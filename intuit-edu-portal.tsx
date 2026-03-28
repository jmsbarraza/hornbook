import { useState, useEffect, useRef, useCallback, memo } from "react";

const T={
  midnight:"#00254A",blue:"#236CFF",kiwi:"#01892E",kiwiBright:"#5BEF76",
  kiwiPale:"#D8FFDB",mint:"#00D5B0",agave:"#38E8F6",greyPale:"#F0F4F6",
  greyMid:"#E2E9ED",bg:"#F7F9FA",muted:"#3D5A7A",faint:"#8FA9C4",
  error:"#D93025",warning:"#C47A0A",
  qboTeal:"#00B8A3",qboBlue:"#4A6FD4",qboPurple:"#7B5EA7",qboMagenta:"#C94080"
};
const FONT="'AvenirNext forINTUIT','Avenir Next',-apple-system,'Helvetica Neue',sans-serif";
const NAV_BG="#0C1F3F";

const IDS={
  home:"M19.557 6.181L10.565 0.234C10.401 0.082 10.188-0.002 9.967 0.000C9.746 0.002 9.533 0.089 9.373 0.244L0.453 6.181C0.163 6.398-0.019 6.721 0.001 7.061C0.021 7.401 0.241 7.701 0.553 7.883C0.864 8.065 1.245 8.099 1.583 7.974C1.920 7.849 2.175 7.580 2.263 7.245L10.001 1.895L17.733 7.244C17.821 7.579 18.076 7.849 18.413 7.975C18.750 8.101 19.131 8.067 19.443 7.885C19.754 7.703 19.974 7.403 19.994 7.063C20.014 6.723 19.833 6.399 19.557 6.181ZM17 19H13V13C13 12.470 12.789 11.961 12.414 11.586C12.039 11.211 11.530 11 11 11H9C8.470 11 7.961 11.211 7.586 11.586C7.211 11.961 7 12.470 7 13V19H3V8.414L10 3.414L17 8.414ZM9 19H11V13H9Z",
  book:"M18 0H14.828C13.742 0 12.682 0.362 11.816 1.030L10 2.400L8.184 1.030C7.318 0.362 6.258 0 5.172 0H2C1.470 0 0.961 0.211 0.586 0.586C0.211 0.961 0 1.470 0 2V16C0 16.530 0.211 17.039 0.586 17.414C0.961 17.789 1.470 18 2 18H5.172C5.854 18 6.520 18.232 7.056 18.662L9.400 20.502C9.576 20.640 9.784 20.708 9.992 20.708C10.200 20.708 10.409 20.640 10.585 20.502L12.944 18.662C13.480 18.232 14.146 18 14.828 18H18C18.530 18 19.039 17.789 19.414 17.414C19.789 17.039 20 16.530 20 16V2C20 1.470 19.789 0.961 19.414 0.586C19.039 0.211 18.530 0 18 0ZM9 17.820L7.924 17C7.048 16.332 5.984 15.972 4.884 15.972H2V2H5.172C5.854 2 6.520 2.232 7.056 2.662L9 4.108ZM18 16H15.116C14.016 16 12.952 16.360 12.076 17.024L11 17.848V4.108L12.944 2.662C13.480 2.232 14.146 2 14.828 2H18Z",
  briefcase:"M17 4H15V3C15 1.343 13.657 0 12 0H8C6.343 0 5 1.343 5 3V4H3C1.343 4 0 5.343 0 7V17C0 18.657 1.343 20 3 20H17C18.657 20 20 18.657 20 17V7C20 5.343 18.657 4 17 4ZM7 3C7 2.448 7.448 2 8 2H12C12.552 2 13 2.448 13 3V4H7ZM18 17C18 17.552 17.552 18 17 18H3C2.448 18 2 17.552 2 17V10H9V11C9 11.552 9.448 12 10 12C10.552 12 11 11.552 11 11V10H18ZM18 8H2V7C2 6.448 2.448 6 3 6H17C17.552 6 18 6.448 18 7Z",
  person2:"M10 12C11.591 12 13.117 12.632 14.243 13.757C15.368 14.883 16 16.409 16 18C16 18.530 15.789 19.039 15.414 19.414C15.039 19.789 14.530 20 14 20H2C1.470 20 0.961 19.789 0.586 19.414C0.211 19.039 0 18.530 0 18C0 16.409 0.632 14.883 1.757 13.757C2.883 12.632 4.409 12 6 12ZM8 11C5.791 11 4 9.209 4 7C4 4.791 5.791 3 8 3C10.209 3 12 4.791 12 7C12 9.209 10.209 11 8 11Z",
  checkmark:"M19.568 0.433C19.185 0.068 18.670-0.080 18.161 0.033C17.653 0.146 17.247 0.508 17.068 0.993L7.568 14.453L2.938 10.433C2.548 10.073 2.006 9.923 1.488 10.033C0.969 10.143 0.548 10.503 0.348 10.993C0.148 11.483 0.198 12.033 0.478 12.473L6.478 20.473C6.719 20.823 7.098 21.053 7.518 21.103C7.564 21.109 7.611 21.113 7.658 21.113C8.028 21.113 8.384 20.973 8.658 20.713L19.658 2.713C19.938 2.273 19.951 1.723 19.694 1.263C19.438 0.803 18.954 0.513 18.438 0.483Z",
  aiSparkles:"M10.174 5.635C10.879 4.429 11.999 3.535 13.319 3.127C11.999 2.719 10.879 1.825 10.174 0.619C9.469 1.825 8.349 2.719 7.029 3.127C8.349 3.535 9.469 4.429 10.174 5.635ZM10.174 18.365C9.469 17.159 8.349 16.265 7.029 15.857C8.349 15.449 9.469 14.555 10.174 13.349C10.879 14.555 11.999 15.449 13.319 15.857C11.999 16.265 10.879 17.159 10.174 18.365ZM4.346 12.127C5.340 11.819 6.172 11.175 6.696 10.300C6.172 9.425 5.340 8.781 4.346 8.473ZM16.002 8.473C15.008 8.781 14.176 9.425 13.652 10.300C14.176 11.175 15.008 11.819 16.002 12.127Z",
  progressBars:"M18 0H2C0.895 0 0 0.895 0 2V18C0 19.105 0.895 20 2 20H18C19.105 20 20 19.105 20 18V2C20 0.895 19.105 0 18 0ZM18 18H2V2H18ZM5 14V10C5 9.448 5.448 9 6 9C6.552 9 7 9.448 7 10V14C7 14.552 6.552 15 6 15C5.448 15 5 14.552 5 14ZM9 14V7C9 6.448 9.448 6 10 6C10.552 6 11 6.448 11 7V14C11 14.552 10.552 15 10 15C9.448 15 9 14.552 9 14ZM13 14V4C13 3.448 13.448 3 14 3C14.552 3 15 3.448 15 4V14C15 14.552 14.552 15 14 15C13.448 15 13 14.552 13 14Z",
  settings:"M9.437 5.995L9.430 5.991C9.143 4.249 7.620 2.979 5.856 2.995C4.913 3.002 4.011 3.381 3.348 4.051C2.684 4.721 2.313 5.627 2.313 6.570C2.313 7.513 2.684 8.419 3.348 9.089C4.011 9.759 4.913 10.138 5.856 10.145L5.862 10.145C7.624 10.160 9.143 8.891 9.432 7.149L20 7.149C20.552 7.149 21 6.701 21 6.149C21 5.597 20.552 5.149 20 5.149H9.437ZM14.137 13.851C13.848 12.109 12.325 10.839 10.561 10.855C9.618 10.862 8.716 11.241 8.053 11.911C7.389 12.581 7.018 13.487 7.018 14.430C7.018 15.373 7.389 16.279 8.053 16.949C8.716 17.619 9.618 17.998 10.561 18.005L10.567 18.005C12.329 18.020 13.848 16.751 14.137 15.009L20 15.009C20.552 15.009 21 14.561 21 14.009C21 13.457 20.552 13.009 20 13.009H14.137Z",
  search:"M19.795 18.420L14.405 13.030C15.462 11.719 16.038 10.090 16.038 8.400C16.038 4.403 12.797 1.162 8.800 1.162C4.803 1.162 1.562 4.403 1.562 8.400C1.562 12.397 4.803 15.638 8.800 15.638C10.218 15.638 11.578 15.228 12.749 14.454L18.218 19.923C18.413 20.112 18.660 20.207 18.907 20.207C19.154 20.207 19.401 20.112 19.596 19.923C19.989 19.534 19.989 18.910 19.595 18.420ZM3.562 8.400C3.562 5.506 5.906 3.162 8.800 3.162C11.694 3.162 14.038 5.506 14.038 8.400C14.038 11.294 11.694 13.638 8.800 13.638C5.906 13.638 3.562 11.294 3.562 8.400Z",
  arrowRight:"M15.706 7.388L8.645 0.327C8.255-0.063 7.622-0.063 7.232 0.327C6.842 0.717 6.842 1.350 7.232 1.740L12.490 7H1C0.448 7 0 7.448 0 8C0 8.552 0.448 9 1 9H12.490L7.232 14.260C6.842 14.650 6.842 15.283 7.232 15.673C7.622 16.063 8.255 16.063 8.645 15.673L15.706 8.612C16.098 8.220 16.098 7.780 15.706 7.388Z",
  chevronRight:"M1.003 14C0.805 14 0.612 13.924 0.467 13.788C0.170 13.504 0.149 13.031 0.420 12.723L5.920 6.500L0.420 0.277C0.149-0.031 0.170-0.504 0.467-0.788C0.765-1.071 1.239-1.050 1.520-0.723L7.520 5.997C7.788 6.290 7.788 6.710 7.520 7.003L1.520 13.723C1.373 13.884 1.189 13.961 1.003 14Z",
  chevronLeft:"M6.992 14C6.806 14 6.626 13.924 6.493 13.788L0.493 7.003C0.224 6.710 0.224 6.290 0.493 5.997L6.493-0.723C6.774-1.050 7.248-1.071 7.546-0.788C7.844-0.504 7.864-0.031 7.594 0.277L2.094 6.500L7.594 12.723C7.864 13.031 7.844 13.504 7.546 13.788C7.400 13.924 7.200 14 6.992 14Z",
  chevronDown:"M6.993 8.011C6.861 8.011 6.734 7.956 6.641 7.855L0.421 0.912C0.159 0.618 0.184 0.162 0.478-0.100C0.772-0.362 1.228-0.337 1.490-0.043L7 6.133L12.510-0.043C12.772-0.337 13.228-0.362 13.522-0.100C13.816 0.162 13.841 0.618 13.579 0.912L7.359 7.855C7.252 7.956 7.125 8.011 6.993 8.011Z",
  plus:"M15 7H9L9.007 1C9.007 0.448 8.559 0 8.007 0C7.455 0 7.007 0.448 7.007 1L7 7H1C0.448 7 0 7.448 0 8C0 8.552 0.448 9 1 9H7V15C7 15.552 7.448 16 8 16C8.552 16 9 15.552 9 15V9H15C15.552 9 16 8.552 16 8C16 7.448 15.552 7 15 7Z",
  notification:"M16.904 16.269L15.532 14.896V9.028C15.532 6.485 13.805 4.302 11.344 3.666V2.674C11.344 2.122 10.896 1.674 10.344 1.674C9.792 1.674 9.344 2.122 9.344 2.674V3.666C6.883 4.302 5.156 6.485 5.156 9.028V14.896L3.784 16.269C3.595 16.461 3.488 16.719 3.488 16.988C3.488 17.540 3.935 17.988 4.488 17.988H8C8 19.093 8.895 19.988 10 19.988C11.105 19.988 12 19.093 12 17.988H15.500C16.052 17.988 16.500 17.540 16.500 16.988C16.500 16.719 16.393 16.461 16.204 16.269Z",
  calendar:"M15 0C15.552 0 16 0.448 16 1V2H18C19.105 2 20 2.895 20 4V18C20 19.105 19.105 20 18 20H2C0.895 20 0 19.105 0 18V4C0 2.895 0.895 2 2 2H4V1C4 0.448 4.448 0 5 0C5.552 0 6 0.448 6 1V2H14V1C14 0.448 14.448 0 15 0ZM18 8H2V18H18ZM18 4H2V6H18Z",
  circleCheck:"M10 0C4.477 0 0 4.477 0 10C0 15.523 4.477 20 10 20C15.523 20 20 15.523 20 10C20 4.477 15.523 0 10 0ZM10 18C5.582 18 2 14.418 2 10C2 5.582 5.582 2 10 2C14.418 2 18 5.582 18 10C18 14.418 14.418 18 10 18ZM14.707 6.293C14.316 5.902 13.684 5.902 13.293 6.293L8.500 11.086L6.707 9.293C6.316 8.902 5.684 8.902 5.293 9.293C4.902 9.684 4.902 10.316 5.293 10.707L7.793 13.207C7.988 13.402 8.244 13.500 8.500 13.500C8.756 13.500 9.012 13.402 9.207 13.207L14.707 7.707C15.098 7.316 15.098 6.684 14.707 6.293Z",
  star:"M15.559 19.079C15.397 19.079 15.238 19.035 15.097 18.951L10 16.100L4.903 18.951C4.594 19.126 4.219 19.098 3.938 18.879C3.657 18.660 3.519 18.288 3.581 17.921L4.603 12.200L0.428 8.129C0.175 7.878 0.088 7.507 0.203 7.170C0.318 6.833 0.617 6.593 0.971 6.549L6.715 5.763L9.264 0.582C9.424 0.225 9.793 0 10.192 0C10.591 0 10.960 0.225 11.120 0.582L13.669 5.763L19.413 6.549C19.767 6.593 20.066 6.833 20.181 7.170C20.296 7.507 20.209 7.878 19.956 8.129L15.781 12.200L16.803 17.921C16.865 18.288 16.727 18.660 16.446 18.879C16.175 19.079 15.863 19.107 15.559 19.079Z",
  trophy:"M18 2H16V1C16 0.448 15.552 0 15 0H5C4.448 0 4 0.448 4 1V2H2C0.895 2 0 2.895 0 4V6C0 8.209 1.791 10 4 10H4.270C4.923 11.345 6.002 12.423 7.347 13.077L7 14H6C5.448 14 5 14.448 5 15V18C5 18.552 5.448 19 6 19H14C14.552 19 15 18.552 15 18V15C15 14.448 14.552 14 14 14H13L12.653 13.077C13.998 12.423 15.077 11.345 15.730 10H16C18.209 10 20 8.209 20 6V4C20 2.895 19.105 2 18 2ZM4 8C2.895 8 2 7.105 2 6V4H4ZM18 6C18 7.105 17.105 8 16 8V4H18Z",
  growth:"M13 1C13 0.448 13.448 0 14 0H19C19.552 0 20 0.448 20 1V6C20 6.552 19.552 7 19 7C18.448 7 18 6.552 18 6V3.414L10.707 10.707C10.317 11.098 9.683 11.098 9.293 10.707L6.500 7.914L1.707 12.707C1.317 13.098 0.683 13.098 0.293 12.707C-0.098 12.317-0.098 11.683 0.293 11.293L5.793 5.793C6.183 5.402 6.817 5.402 7.207 5.793L10 8.586L16.586 2H14C13.448 2 13 1.552 13 1Z",
  chartLine:"M19 18.023H3C2.448 18 2 17.552 2 17V1C2 0.448 1.552 0 1 0C0.448 0 0 0.448 0 1V17C0 18.657 1.343 20 3 20H19.023C19.575 20.023 20.023 19.575 20.023 19.023C20.023 18.471 19.552 18.023 19 18.023Z",
  receipt:"M14 6H4C3.448 6 3 6.448 3 7C3 7.552 3.448 8 4 8H14C14.552 8 15 7.552 15 7C15 6.448 14.552 6 14 6ZM11 10H4C3.448 10 3 10.448 3 11C3 11.552 3.448 12 4 12H11C11.552 12 12 11.552 12 11C12 10.448 11.552 10 11 10ZM17 0H3C1.343 0 0 1.343 0 3V21C0 21.552 0.448 22 1 22C1.265 22 1.520 21.895 1.707 21.707L3.914 19.500L5.707 21.293C6.098 21.683 6.731 21.683 7.121 21.293L9 19.414L10.879 21.293C11.269 21.683 11.902 21.683 12.293 21.293L14.086 19.500L16.293 21.707C16.480 21.895 16.735 22 17 22C17.552 22 18 21.552 18 21V3C18 1.343 16.657 0 15 0ZM16 18.586L14.707 17.293C14.317 16.902 13.683 16.902 13.293 17.293L11.500 19.086L9.707 17.293C9.317 16.902 8.683 16.902 8.293 17.293L6.500 19.086L4.707 17.293C4.317 16.902 3.683 16.902 3.293 17.293L2 18.586V3C2 2.448 2.448 2 3 2H15C15.552 2 16 2.448 16 3Z",
  invoice:"M15.002 20.018H14.995C14.463 20.016 13.957 19.804 13.581 19.424L12.004 17.836L10.424 19.424C10.048 19.804 9.540 20.018 9.006 20.018C8.472 20.018 7.963 19.804 7.584 19.418L5.996 17.836L4.416 19.418C4.038 19.804 3.532 20.018 2.998 20.018C2.446 20.018 1.924 19.792 1.542 19.384C1.160 18.976 0.970 18.436 1.010 17.884L2 4V3C2 1.346 3.346 0 5 0H15C16.654 0 18 1.346 18 3V4L19 17.884C19.040 18.436 18.850 18.976 18.466 19.384C18.080 19.792 17.556 20.018 17.002 20.018ZM5 2C4.448 2 4 2.448 4 3V4H16V3C16 2.448 15.552 2 15 2ZM13 10H7C6.448 10 6 10.448 6 11C6 11.552 6.448 12 7 12H13C13.552 12 14 11.552 14 11C14 10.448 13.552 10 13 10Z",
  cash:"M20 4H0C-0.552 4-1 4.448-1 5V15C-1 15.552-0.552 16 0 16H20C20.552 16 21 15.552 21 15V5C21 4.448 20.552 4 20 4ZM10 8C8.895 8 8 8.895 8 10C8 11.105 8.895 12 10 12C11.105 12 12 11.105 12 10C12 8.895 11.105 8 10 8Z",
  closeX:"M12 10.586L17.293 5.293C17.684 4.902 17.684 4.270 17.293 3.879C16.902 3.488 16.270 3.488 15.879 3.879L10.586 9.172L5.293 3.879C4.902 3.488 4.270 3.488 3.879 3.879C3.488 4.270 3.488 4.902 3.879 5.293L9.172 10.586L3.879 15.879C3.488 16.270 3.488 16.902 3.879 17.293C4.074 17.488 4.330 17.586 4.586 17.586C4.842 17.586 5.098 17.488 5.293 17.293L10.586 12L15.879 17.293C16.074 17.488 16.330 17.586 16.586 17.586C16.842 17.586 17.098 17.488 17.293 17.293C17.684 16.902 17.684 16.270 17.293 15.879Z",
  edit:"M18.702 2.296L17.290 0.884C16.516 0.110 15.258 0.110 14.484 0.884L2.278 13.090C2.156 13.212 2.074 13.368 2.040 13.538L0.974 18.734C0.924 18.984 1.002 19.242 1.180 19.428C1.326 19.578 1.528 19.660 1.736 19.660C1.786 19.660 1.836 19.654 1.886 19.644L7.082 18.578C7.252 18.544 7.408 18.462 7.530 18.340L19.736 6.134C20.088 5.782 20.088 5.210 19.736 4.858Z",
  send:"M16.063 7.181L2.937 0.618C2.265 0.280 1.459 0.441 0.963 0.999C0.467 1.557 0.392 2.374 0.779 3.013L3.947 8.281C4.064 8.474 4.064 8.718 3.947 8.911L0.779 14.179C0.392 14.818 0.467 15.635 0.963 16.193C1.459 16.751 2.265 16.912 2.937 16.574L16.063 10.011C16.647 9.722 17.012 9.126 17.012 8.470C17.012 7.814 16.647 7.218 16.063 7.181Z",
  mic:"M7 13C8.061 13 9.078 12.579 9.828 11.828C10.579 11.078 11 10.061 11 9V4C11 2.939 10.579 1.922 9.828 1.172C9.078 0.421 8.061 0 7 0C5.939 0 4.922 0.421 4.172 1.172C3.421 1.922 3 2.939 3 4V9C3 10.061 3.421 11.078 4.172 11.828C4.922 12.579 5.939 13 7 13ZM5 4C5 3.470 5.211 2.961 5.586 2.586C5.961 2.211 6.470 2 7 2C7.530 2 8.039 2.211 8.414 2.586C8.789 2.961 9 3.470 9 4V9C9 9.530 8.789 10.039 8.414 10.414C8.039 10.789 7.530 11 7 11C6.470 11 5.961 10.789 5.586 10.414C5.211 10.039 5 9.530 5 9ZM14 9C14 8.735 13.895 8.480 13.707 8.293C13.520 8.105 13.265 8 13 8C12.735 8 12.480 8.105 12.293 8.293C12.105 8.480 12 8.735 12 9C12 10.326 11.473 11.598 10.536 12.536C9.598 13.473 8.326 14 7 14C5.674 14 4.402 13.473 3.464 12.536C2.527 11.598 2 10.326 2 9C2 8.735 1.895 8.480 1.707 8.293C1.520 8.105 1.265 8 1 8C0.735 8 0.480 8.105 0.293 8.293C0.105 8.480 0 8.735 0 9C0.003 10.682 0.611 12.306 1.713 13.576C2.814 14.847 4.336 15.679 6 15.920V18H5C4.448 18 0 18.448 0 19C0 19.552 0.448 20 1 20H9C9.265 20 9.520 19.895 9.707 19.707C9.895 19.520 10 19.265 10 19C10 18.735 9.895 18.480 9.707 18.293C9.520 18.105 9.265 18 9 18H8V15.920C9.664 15.679 11.186 14.847 12.287 13.576C13.389 12.306 13.997 10.682 14 9Z"
};
  book:"M18 0H14.828C13.742 0 12.682 0.362 11.816 1.030L10 2.400L8.184 1.030C7.318 0.362 6.258 0 5.172 0H2C1.470 0 0.961 0.211 0.586 0.586C0.211 0.961 0 1.470 0 2V16C0 16.530 0.211 17.039 0.586 17.414C0.961 17.789 1.470 18 2 18H5.172C5.854 18 6.520 18.232 7.056 18.662L9.400 20.502C9.576 20.640 9.784 20.708 9.992 20.708C10.200 20.708 10.409 20.640 10.585 20.502L12.944 18.662C13.480 18.232 14.146 18 14.828 18H18C18.530 18 19.039 17.789 19.414 17.414C19.789 17.039 20 16.530 20 16V2C20 1.470 19.789 0.961 19.414 0.586C19.039 0.211 18.530 0 18 0ZM9 17.820L7.924 17C7.048 16.332 5.984 15.972 4.884 15.972H2V2H5.172C5.854 2 6.520 2.232 7.056 2.662L9 4.108ZM18 16H15.116C14.016 16 12.952 16.360 12.076 17.024L11 17.848V4.108L12.944 2.662C13.480 2.232 14.146 2 14.828 2H18Z",
  briefcase:"M17 4H15V3C15 1.343 13.657 0 12 0H8C6.343 0 5 1.343 5 3V4H3C1.343 4 0 5.343 0 7V17C0 18.657 1.343 20 3 20H17C18.657 20 20 18.657 20 17V7C20 5.343 18.657 4 17 4ZM7 3C7 2.448 7.448 2 8 2H12C12.552 2 13 2.448 13 3V4H7ZM18 17C18 17.552 17.552 18 17 18H3C2.448 18 2 17.552 2 17V10H9V11C9 11.552 9.448 12 10 12C10.552 12 11 11.552 11 11V10H18ZM18 8H2V7C2 6.448 2.448 6 3 6H17C17.552 6 18 6.448 18 7Z",
  person2:"M10 12C11.591 12 13.117 12.632 14.243 13.757C15.368 14.883 16 16.409 16 18C16 18.530 15.789 19.039 15.414 19.414C15.039 19.789 14.530 20 14 20H2C1.470 20 0.961 19.789 0.586 19.414C0.211 19.039 0 18.530 0 18C0 16.409 0.632 14.883 1.757 13.757C2.883 12.632 4.409 12 6 12ZM8 11C5.791 11 4 9.209 4 7C4 4.791 5.791 3 8 3C10.209 3 12 4.791 12 7C12 9.209 10.209 11 8 11Z",
  checkmark:"M19.568 0.433C19.185 0.068 18.670-0.080 18.161 0.033C17.653 0.146 17.247 0.508 17.068 0.993L7.568 14.453L2.938 10.433C2.548 10.073 2.006 9.923 1.488 10.033C0.969 10.143 0.548 10.503 0.348 10.993C0.148 11.483 0.198 12.033 0.478 12.473L6.478 20.473C6.719 20.823 7.098 21.053 7.518 21.103C7.564 21.109 7.611 21.113 7.658 21.113C8.028 21.113 8.384 20.973 8.658 20.713L19.658 2.713C19.938 2.273 19.951 1.723 19.694 1.263C19.438 0.803 18.954 0.513 18.438 0.483Z",
  aiSparkles:"M10.174 5.635C10.879 4.429 11.999 3.535 13.319 3.127C11.999 2.719 10.879 1.825 10.174 0.619C9.469 1.825 8.349 2.719 7.029 3.127C8.349 3.535 9.469 4.429 10.174 5.635ZM10.174 18.365C9.469 17.159 8.349 16.265 7.029 15.857C8.349 15.449 9.469 14.555 10.174 13.349C10.879 14.555 11.999 15.449 13.319 15.857C11.999 16.265 10.879 17.159 10.174 18.365ZM4.346 12.127C5.340 11.819 6.172 11.175 6.696 10.300C6.172 9.425 5.340 8.781 4.346 8.473ZM16.002 8.473C15.008 8.781 14.176 9.425 13.652 10.300C14.176 11.175 15.008 11.819 16.002 12.127Z",
  progressBars:"M18 0H2C0.895 0 0 0.895 0 2V18C0 19.105 0.895 20 2 20H18C19.105 20 20 19.105 20 18V2C20 0.895 19.105 0 18 0ZM18 18H2V2H18ZM5 14V10C5 9.448 5.448 9 6 9C6.552 9 7 9.448 7 10V14C7 14.552 6.552 15 6 15C5.448 15 5 14.552 5 14ZM9 14V7C9 6.448 9.448 6 10 6C10.552 6 11 6.448 11 7V14C11 14.552 10.552 15 10 15C9.448 15 9 14.552 9 14ZM13 14V4C13 3.448 13.448 3 14 3C14.552 3 15 3.448 15 4V14C15 14.552 14.552 15 14 15C13.448 15 13 14.552 13 14Z",
  settings:"M9.437 5.995L9.430 5.991C9.143 4.249 7.620 2.979 5.856 2.995C4.913 3.002 4.011 3.381 3.348 4.051C2.684 4.721 2.313 5.627 2.313 6.570C2.313 7.513 2.684 8.419 3.348 9.089C4.011 9.759 4.913 10.138 5.856 10.145L5.862 10.145C7.624 10.160 9.143 8.891 9.432 7.149L20 7.149C20.552 7.149 21 6.701 21 6.149C21 5.597 20.552 5.149 20 5.149H9.437ZM14.137 13.851C13.848 12.109 12.325 10.839 10.561 10.855C9.618 10.862 8.716 11.241 8.053 11.911C7.389 12.581 7.018 13.487 7.018 14.430C7.018 15.373 7.389 16.279 8.053 16.949C8.716 17.619 9.618 17.998 10.561 18.005L10.567 18.005C12.329 18.020 13.848 16.751 14.137 15.009L20 15.009C20.552 15.009 21 14.561 21 14.009C21 13.457 20.552 13.009 20 13.009H14.137Z",
  search:"M19.795 18.420L14.405 13.030C15.462 11.719 16.038 10.090 16.038 8.400C16.038 4.403 12.797 1.162 8.800 1.162C4.803 1.162 1.562 4.403 1.562 8.400C1.562 12.397 4.803 15.638 8.800 15.638C10.218 15.638 11.578 15.228 12.749 14.454L18.218 19.923C18.413 20.112 18.660 20.207 18.907 20.207C19.154 20.207 19.401 20.112 19.596 19.923C19.989 19.534 19.989 18.910 19.595 18.420ZM3.562 8.400C3.562 5.506 5.906 3.162 8.800 3.162C11.694 3.162 14.038 5.506 14.038 8.400C14.038 11.294 11.694 13.638 8.800 13.638C5.906 13.638 3.562 11.294 3.562 8.400Z",
  arrowRight:"M15.706 7.388L8.645 0.327C8.255-0.063 7.622-0.063 7.232 0.327C6.842 0.717 6.842 1.350 7.232 1.740L12.490 7H1C0.448 7 0 7.448 0 8C0 8.552 0.448 9 1 9H12.490L7.232 14.260C6.842 14.650 6.842 15.283 7.232 15.673C7.622 16.063 8.255 16.063 8.645 15.673L15.706 8.612C16.098 8.220 16.098 7.780 15.706 7.388Z",
  chevronRight:"M1.003 14C0.805 14 0.612 13.924 0.467 13.788C0.170 13.504 0.149 13.031 0.420 12.723L5.920 6.500L0.420 0.277C0.149-0.031 0.170-0.504 0.467-0.788C0.765-1.071 1.239-1.050 1.520-0.723L7.520 5.997C7.788 6.290 7.788 6.710 7.520 7.003L1.520 13.723C1.373 13.884 1.189 13.961 1.003 14Z",
  chevronLeft:"M6.992 14C6.806 14 6.626 13.924 6.493 13.788L0.493 7.003C0.224 6.710 0.224 6.290 0.493 5.997L6.493-0.723C6.774-1.050 7.248-1.071 7.546-0.788C7.844-0.504 7.864-0.031 7.594 0.277L2.094 6.500L7.594 12.723C7.864 13.031 7.844 13.504 7.546 13.788C7.400 13.924 7.200 14 6.992 14Z",
  chevronDown:"M6.993 8.011C6.861 8.011 6.734 7.956 6.641 7.855L0.421 0.912C0.159 0.618 0.184 0.162 0.478-0.100C0.772-0.362 1.228-0.337 1.490-0.043L7 6.133L12.510-0.043C12.772-0.337 13.228-0.362 13.522-0.100C13.816 0.162 13.841 0.618 13.579 0.912L7.359 7.855C7.252 7.956 7.125 8.011 6.993 8.011Z",
  plus:"M15 7H9L9.007 1C9.007 0.448 8.559 0 8.007 0C7.455 0 7.007 0.448 7.007 1L7 7H1C0.448 7 0 7.448 0 8C0 8.552 0.448 9 1 9H7V15C7 15.552 7.448 16 8 16C8.552 16 9 15.552 9 15V9H15C15.552 9 16 8.552 16 8C16 7.448 15.552 7 15 7Z",
  notification:"M16.904 16.269L15.532 14.896V9.028C15.532 6.485 13.805 4.302 11.344 3.666V2.674C11.344 2.122 10.896 1.674 10.344 1.674C9.792 1.674 9.344 2.122 9.344 2.674V3.666C6.883 4.302 5.156 6.485 5.156 9.028V14.896L3.784 16.269C3.595 16.461 3.488 16.719 3.488 16.988C3.488 17.540 3.935 17.988 4.488 17.988H8C8 19.093 8.895 19.988 10 19.988C11.105 19.988 12 19.093 12 17.988H15.500C16.052 17.988 16.500 17.540 16.500 16.988C16.500 16.719 16.393 16.461 16.204 16.269Z",
  calendar:"M15 0C15.552 0 16 0.448 16 1V2H18C19.105 2 20 2.895 20 4V18C20 19.105 19.105 20 18 20H2C0.895 20 0 19.105 0 18V4C0 2.895 0.895 2 2 2H4V1C4 0.448 4.448 0 5 0C5.552 0 6 0.448 6 1V2H14V1C14 0.448 14.448 0 15 0ZM18 8H2V18H18ZM18 4H2V6H18Z",
  circleCheck:"M10 0C4.477 0 0 4.477 0 10C0 15.523 4.477 20 10 20C15.523 20 20 15.523 20 10C20 4.477 15.523 0 10 0ZM10 18C5.582 18 2 14.418 2 10C2 5.582 5.582 2 10 2C14.418 2 18 5.582 18 10C18 14.418 14.418 18 10 18ZM14.707 6.293C14.316 5.902 13.684 5.902 13.293 6.293L8.500 11.086L6.707 9.293C6.316 8.902 5.684 8.902 5.293 9.293C4.902 9.684 4.902 10.316 5.293 10.707L7.793 13.207C7.988 13.402 8.244 13.500 8.500 13.500C8.756 13.500 9.012 13.402 9.207 13.207L14.707 7.707C15.098 7.316 15.098 6.684 14.707 6.293Z",
  star:"M15.559 19.079C15.397 19.079 15.238 19.035 15.097 18.951L10 16.100L4.903 18.951C4.594 19.126 4.219 19.098 3.938 18.879C3.657 18.660 3.519 18.288 3.581 17.921L4.603 12.200L0.428 8.129C0.175 7.878 0.088 7.507 0.203 7.170C0.318 6.833 0.617 6.593 0.971 6.549L6.715 5.763L9.264 0.582C9.424 0.225 9.793 0 10.192 0C10.591 0 10.960 0.225 11.120 0.582L13.669 5.763L19.413 6.549C19.767 6.593 20.066 6.833 20.181 7.170C20.296 7.507 20.209 7.878 19.956 8.129L15.781 12.200L16.803 17.921C16.865 18.288 16.727 18.660 16.446 18.879C16.175 19.079 15.863 19.107 15.559 19.079Z",
  trophy:"M18 2H16V1C16 0.448 15.552 0 15 0H5C4.448 0 4 0.448 4 1V2H2C0.895 2 0 2.895 0 4V6C0 8.209 1.791 10 4 10H4.270C4.923 11.345 6.002 12.423 7.347 13.077L7 14H6C5.448 14 5 14.448 5 15V18C5 18.552 5.448 19 6 19H14C14.552 19 15 18.552 15 18V15C15 14.448 14.552 14 14 14H13L12.653 13.077C13.998 12.423 15.077 11.345 15.730 10H16C18.209 10 20 8.209 20 6V4C20 2.895 19.105 2 18 2ZM4 8C2.895 8 2 7.105 2 6V4H4ZM18 6C18 7.105 17.105 8 16 8V4H18Z",
  growth:"M13 1C13 0.448 13.448 0 14 0H19C19.552 0 20 0.448 20 1V6C20 6.552 19.552 7 19 7C18.448 7 18 6.552 18 6V3.414L10.707 10.707C10.317 11.098 9.683 11.098 9.293 10.707L6.500 7.914L1.707 12.707C1.317 13.098 0.683 13.098 0.293 12.707C-0.098 12.317-0.098 11.683 0.293 11.293L5.793 5.793C6.183 5.402 6.817 5.402 7.207 5.793L10 8.586L16.586 2H14C13.448 2 13 1.552 13 1Z",
  chartLine:"M19 18.023H3C2.448 18 2 17.552 2 17V1C2 0.448 1.552 0 1 0C0.448 0 0 0.448 0 1V17C0 18.657 1.343 20 3 20H19.023C19.575 20.023 20.023 19.575 20.023 19.023C20.023 18.471 19.552 18.023 19 18.023Z",
  receipt:"M14 6H4C3.448 6 3 6.448 3 7C3 7.552 3.448 8 4 8H14C14.552 8 15 7.552 15 7C15 6.448 14.552 6 14 6ZM11 10H4C3.448 10 3 10.448 3 11C3 11.552 3.448 12 4 12H11C11.552 12 12 11.552 12 11C12 10.448 11.552 10 11 10ZM17 0H3C1.343 0 0 1.343 0 3V21C0 21.552 0.448 22 1 22C1.265 22 1.520 21.895 1.707 21.707L3.914 19.500L5.707 21.293C6.098 21.683 6.731 21.683 7.121 21.293L9 19.414L10.879 21.293C11.269 21.683 11.902 21.683 12.293 21.293L14.086 19.500L16.293 21.707C16.480 21.895 16.735 22 17 22C17.552 22 18 21.552 18 21V3C18 1.343 16.657 0 15 0ZM16 18.586L14.707 17.293C14.317 16.902 13.683 16.902 13.293 17.293L11.500 19.086L9.707 17.293C9.317 16.902 8.683 16.902 8.293 17.293L6.500 19.086L4.707 17.293C4.317 16.902 3.683 16.902 3.293 17.293L2 18.586V3C2 2.448 2.448 2 3 2H15C15.552 2 16 2.448 16 3Z",
  invoice:"M15.002 20.018H14.995C14.463 20.016 13.957 19.804 13.581 19.424L12.004 17.836L10.424 19.424C10.048 19.804 9.540 20.018 9.006 20.018C8.472 20.018 7.963 19.804 7.584 19.418L5.996 17.836L4.416 19.418C4.038 19.804 3.532 20.018 2.998 20.018C2.446 20.018 1.924 19.792 1.542 19.384C1.160 18.976 0.970 18.436 1.010 17.884L2 4V3C2 1.346 3.346 0 5 0H15C16.654 0 18 1.346 18 3V4L19 17.884C19.040 18.436 18.850 18.976 18.466 19.384C18.080 19.792 17.556 20.018 17.002 20.018ZM5 2C4.448 2 4 2.448 4 3V4H16V3C16 2.448 15.552 2 15 2ZM13 10H7C6.448 10 6 10.448 6 11C6 11.552 6.448 12 7 12H13C13.552 12 14 11.552 14 11C14 10.448 13.552 10 13 10Z",
  cash:"M20 4H0C-0.552 4-1 4.448-1 5V15C-1 15.552-0.552 16 0 16H20C20.552 16 21 15.552 21 15V5C21 4.448 20.552 4 20 4ZM10 8C8.895 8 8 8.895 8 10C8 11.105 8.895 12 10 12C11.105 12 12 11.105 12 10C12 8.895 11.105 8 10 8Z",
  closeX:"M12 10.586L17.293 5.293C17.684 4.902 17.684 4.270 17.293 3.879C16.902 3.488 16.270 3.488 15.879 3.879L10.586 9.172L5.293 3.879C4.902 3.488 4.270 3.488 3.879 3.879C3.488 4.270 3.488 4.902 3.879 5.293L9.172 10.586L3.879 15.879C3.488 16.270 3.488 16.902 3.879 17.293C4.074 17.488 4.330 17.586 4.586 17.586C4.842 17.586 5.098 17.488 5.293 17.293L10.586 12L15.879 17.293C16.074 17.488 16.330 17.586 16.586 17.586C16.842 17.586 17.098 17.488 17.293 17.293C17.684 16.902 17.684 16.270 17.293 15.879Z",
  edit:"M18.702 2.296L17.290 0.884C16.516 0.110 15.258 0.110 14.484 0.884L2.278 13.090C2.156 13.212 2.074 13.368 2.040 13.538L0.974 18.734C0.924 18.984 1.002 19.242 1.180 19.428C1.326 19.578 1.528 19.660 1.736 19.660C1.786 19.660 1.836 19.654 1.886 19.644L7.082 18.578C7.252 18.544 7.408 18.462 7.530 18.340L19.736 6.134C20.088 5.782 20.088 5.210 19.736 4.858Z",
  send:"M16.063 7.181L2.937 0.618C2.265 0.280 1.459 0.441 0.963 0.999C0.467 1.557 0.392 2.374 0.779 3.013L3.947 8.281C4.064 8.474 4.064 8.718 3.947 8.911L0.779 14.179C0.392 14.818 0.467 15.635 0.963 16.193C1.459 16.751 2.265 16.912 2.937 16.574L16.063 10.011C16.647 9.722 17.012 9.126 17.012 8.470C17.012 7.814 16.647 7.218 16.063 7.181Z",
  mic:"M7 13C8.061 13 9.078 12.579 9.828 11.828C10.579 11.078 11 10.061 11 9V4C11 2.939 10.579 1.922 9.828 1.172C9.078 0.421 8.061 0 7 0C5.939 0 4.922 0.421 4.172 1.172C3.421 1.922 3 2.939 3 4V9C3 10.061 3.421 11.078 4.172 11.828C4.922 12.579 5.939 13 7 13ZM5 4C5 3.470 5.211 2.961 5.586 2.586C5.961 2.211 6.470 2 7 2C7.530 2 8.039 2.211 8.414 2.586C8.789 2.961 9 3.470 9 4V9C9 9.530 8.789 10.039 8.414 10.414C8.039 10.789 7.530 11 7 11C6.470 11 5.961 10.789 5.586 10.414C5.211 10.039 5 9.530 5 9ZM14 9C14 8.735 13.895 8.480 13.707 8.293C13.520 8.105 13.265 8 13 8C12.735 8 12.480 8.105 12.293 8.293C12.105 8.480 12 8.735 12 9C12 10.326 11.473 11.598 10.536 12.536C9.598 13.473 8.326 14 7 14C5.674 14 4.402 13.473 3.464 12.536C2.527 11.598 2 10.326 2 9C2 8.735 1.895 8.480 1.707 8.293C1.520 8.105 1.265 8 1 8C0.735 8 0.480 8.105 0.293 8.293C0.105 8.480 0 8.735 0 9C0.003 10.682 0.611 12.306 1.713 13.576C2.814 14.847 4.336 15.679 6 15.920V18H5C4.448 18 0 18.448 0 19C0 19.552 0.448 20 1 20H9C9.265 20 9.520 19.895 9.707 19.707C9.895 19.520 10 19.265 10 19C10 18.735 9.895 18.480 9.707 18.293C9.520 18.105 9.265 18 9 18H8V15.920C9.664 15.679 11.186 14.847 12.287 13.576C13.389 12.306 13.997 10.682 14 9Z",
};

function Icon(props){
  const name=props.name, sz=props.size||16, cl=props.color||"currentColor", sx=props.style||{};
  const d=IDS[name];
  if(!d) return <span style={{width:sz,height:sz,display:"inline-block",...sx}}/>;
  return <svg width={sz} height={sz} viewBox="0 0 20 20" fill="none" style={{flexShrink:0,...sx}}><path d={d} fill={cl}/></svg>;
}

const LMS_COLORS={"Google Classroom":"#0F9D58","Canvas LMS":"#E66000","Clever SSO":"#1464F4"};
const CLASS_LMS_MAP={1:"Google Classroom",2:"Canvas LMS"};

function LMSBadge(props){
  const name=props.name;
  if(!name) return null;
  const color=LMS_COLORS[name]||T.muted;
  return(
    <span style={{display:"inline-flex",alignItems:"center",gap:5,background:"#fff",border:"1px solid #E2E9ED",borderRadius:4,padding:"2px 8px",fontSize:10.5,color:T.muted,fontFamily:FONT,fontWeight:500,flexShrink:0,whiteSpace:"nowrap"}}>
      <span style={{width:7,height:7,borderRadius:2,background:color,flexShrink:0,display:"inline-block"}}/>{name}
    </span>
  );
}

const GoogleClassroomLogo=function(props){
  const size=props.size||40;
  return(
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect width="40" height="40" rx="8" fill="#fff" stroke="#E2E9ED" strokeWidth="1"/>
      <rect x="8" y="10" width="24" height="18" rx="2" fill="#0F9D58"/>
      <rect x="12" y="15" width="16" height="2" rx="1" fill="white"/>
      <rect x="12" y="19" width="16" height="2" rx="1" fill="white"/>
      <rect x="12" y="23" width="10" height="2" rx="1" fill="white"/>
      <circle cx="29" cy="29" r="6" fill="#F4B400"/>
      <path d="M27 29L28.5 30.5L31 28" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
};
const CanvasLogo=function(props){
  const size=props.size||40;
  return(
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect width="40" height="40" rx="8" fill="#E66000"/>
      <circle cx="20" cy="20" r="10" stroke="white" strokeWidth="2" fill="none"/>
      <circle cx="20" cy="20" r="6" stroke="white" strokeWidth="2" fill="none"/>
      <circle cx="20" cy="20" r="2.5" fill="white"/>
    </svg>
  );
};
const CleverLogo=function(props){
  const size=props.size||40;
  return(
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect width="40" height="40" rx="8" fill="#1464F4"/>
      <path d="M25 14C23.2 12.5 21 11.5 18.5 11.5C13.3 11.5 9 15.8 9 21C9 26.2 13.3 30.5 18.5 30.5C21 30.5 23.2 29.5 25 28" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <path d="M21 17.5L28 21L21 24.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );
};

function CourseThumbnail(props){
  const course=props.course;
  const [err,setErr]=useState(false);
  const col=(course.color||"#00254A").replace("#","");
  const placeholderUrl="https://placehold.co/320x180/"+col+"/ffffff?text="+encodeURIComponent(course.title.slice(0,20));
  if(err){
    return(
      <div style={{position:"absolute",inset:0,background:"linear-gradient(135deg,"+course.color+"cc,"+course.color+"88)",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <Icon name={course.icon} size={36} color="rgba(255,255,255,0.5)"/>
      </div>
    );
  }
  return <img src={course.thumbnailUrl||placeholderUrl} alt={course.title} onError={()=>setErr(true)} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}}/>;
}

const AskInput=function(props){
  const value=props.value, onChange=props.onChange, onKeyDown=props.onKeyDown, onSubmit=props.onSubmit, autoFocus=props.autoFocus||false, size=props.size||"lg";
  const lg=size==="lg";
  const outerPad=lg?"8px 12px 8px 8px":"5px 10px 5px 6px";
  const iconSz=lg?36:28;
  const sparkSz=lg?16:13;
  const inputFz=lg?16:14;
  const micSz=lg?20:17;
  const btnPad=lg?"4px 6px":"2px 4px";
  return(
    <div style={{padding:"2px",borderRadius:9999,background:"linear-gradient(90deg,#236CFF 0%,#00D0E0 50%,#5BEF76 100%)",boxShadow:"0 0 8px rgba(0,119,197,0.2)"}}>
      <div style={{display:"flex",alignItems:"center",gap:lg?10:8,background:"#fff",borderRadius:9999,padding:outerPad}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",width:iconSz,height:iconSz,borderRadius:9999,background:"rgba(57,58,61,0.05)",flexShrink:0,padding:lg?6:4}}>
          <Icon name="aiSparkles" size={sparkSz} color={T.blue}/>
        </div>
        <input value={value} onChange={onChange} onKeyDown={onKeyDown} placeholder="Ask anything" autoFocus={autoFocus} style={{flex:1,background:"transparent",border:"none",color:T.midnight,fontSize:inputFz,minWidth:0,fontFamily:FONT,outline:"none"}}/>
        <button onClick={onSubmit} style={{background:"none",border:"none",cursor:"pointer",padding:btnPad,flexShrink:0,display:"flex",alignItems:"center"}}>
          <Icon name="mic" size={micSz} color="#6b6c72"/>
        </button>
      </div>
    </div>
  );
};

const TYPE_TABS=["All","Course","Simulation","Game","Video","Activity"];

const COURSES=[
  {id:"financial-literacy",title:"Importance of Financial Literacy",type:"Course",subject:"Personal Finance",tag:"Start Here",desc:"Build a foundation in financial literacy. Understand what it means to be financially capable, your relationship to money, and the role of financial role models.",duration:"2 hrs",lessons:5,level:"Beginner",standards:"CEE · Jump$tart",color:"#01892E",icon:"book",units:[{id:"u1",label:"Becoming Financially Literate",modules:["Introduction","Let's Get Started!","Why Financial Literacy Matters","Your Relationship to Your Finances","Financial Role Models"]}]},
  {id:"money-mindsets",title:"Money Mindsets",type:"Course",subject:"Personal Finance",tag:"Personal Finance",desc:"Explore how mindset shapes financial decision-making. Learn to make responsible purchasing decisions and avoid consumer fraud.",duration:"2 hrs",lessons:4,level:"Beginner",standards:"CEE · Jump$tart",color:"#00254A",icon:"book",units:[{id:"u1",label:"Making Money Decisions",modules:["Introduction","Making Purchasing Decisions","Becoming a Responsible Consumer","Avoiding Consumer Fraud"]}]},
  {id:"banking",title:"Banking",type:"Course",subject:"Personal Finance",tag:"Personal Finance",desc:"Understand how banking works, explore checking and savings accounts, and learn to manage online banking confidently.",duration:"4 hrs",lessons:13,level:"Beginner",standards:"CEE · Jump$tart",color:"#236CFF",icon:"briefcase",units:[{id:"u1",label:"Introduction to Banking",modules:["Introduction","Understanding Banking","Exploring Banking Services","Banking Responsibly"]},{id:"u2",label:"Investigating Checking Accounts",modules:["Exploring Checking Accounts","Understanding Checking Accounts","Differentiating Checking Account Types"]},{id:"u3",label:"Leveraging Savings Accounts",modules:["Exploring Savings Accounts","Saving Strategies","Selecting a Savings Account"]},{id:"u4",label:"Managing Online Banking",modules:["Introducing Banking","Investigating Checking Accounts","Leveraging Savings Accounts","Managing Online Banking"]}]},
  {id:"budgeting",title:"Budgeting",type:"Course",subject:"Personal Finance",tag:"Personal Finance",desc:"Learn to build and manage a budget, read a pay stub, and make goal-based financial decisions.",duration:"3 hrs",lessons:8,level:"Beginner",standards:"CEE · Jump$tart",color:"#C47A0A",icon:"receipt",units:[{id:"u1",label:"Budgeting Basics",modules:["Introduction","Reading a Pay Stub","Building a Budget","Goal-Based Financial Decisions"]}]},
  {id:"saving",title:"Saving",type:"Course",subject:"Personal Finance",tag:"Personal Finance",desc:"Discover saving strategies, build emergency funds, and understand the difference between short and long-term financial goals.",duration:"3 hrs",lessons:6,level:"Beginner",standards:"CEE · Jump$tart",color:"#00B797",icon:"cash",units:[{id:"u1",label:"Saving Strategies",modules:["Introduction","Why Saving Matters","Emergency Funds","Short vs Long-Term Goals","Saving Tools & Accounts"]}]},
  {id:"credit",title:"Credit",type:"Course",subject:"Personal Finance",tag:"Personal Finance",desc:"Understand credit scores, credit reports, types of debt, interest rates, and how to build and protect good credit.",duration:"3 hrs",lessons:8,level:"Beginner",standards:"CEE · Jump$tart",color:"#3D5A7A",icon:"cash",units:[{id:"u1",label:"Understanding Credit",modules:["Introduction","What is Credit?","Credit Reports & Scores","Credit Cards 101"]},{id:"u2",label:"Managing Debt",modules:["Types of Debt","Interest & APR","Building Good Credit","Protecting Your Credit"]}]},
  {id:"investing",title:"Investing",type:"Course",subject:"Personal Finance",tag:"Personal Finance",desc:"Explore the basics of investing, types of investments, risk and return, and how to start building long-term wealth.",duration:"3 hrs",lessons:7,level:"Intermediate",standards:"CEE · Jump$tart",color:"#2A9D00",icon:"growth",units:[{id:"u1",label:"Investing Fundamentals",modules:["Introduction","Why Invest?","Types of Investments","Risk & Return","Getting Started"]}]},
  {id:"career-planning",title:"Career Planning",type:"Course",subject:"Personal Finance",tag:"Personal Finance",desc:"Plan for your career path, explore continuing education, navigate economic cycles, and learn about starting a side hustle or business.",duration:"4 hrs",lessons:8,level:"Intermediate",standards:"CEE · Jump$tart",color:"#00254A",icon:"briefcase",units:[{id:"u1",label:"Planning Your Career",modules:["Introduction","Career Pathways","Continuing Education & Training","Economic Cycles & Wages","Side Hustles & Small Business"]}]},
  {id:"paying-for-college",title:"Paying for College",type:"Course",subject:"Personal Finance",tag:"Personal Finance",desc:"Prepare for the real cost of college, explore financial aid, scholarships, and student loans to make informed decisions.",duration:"3 hrs",lessons:6,level:"Beginner",standards:"CEE · Jump$tart",color:"#236CFF",icon:"book",units:[{id:"u1",label:"College Finance",modules:["Introduction","College Costs Beyond Tuition","Financial Aid & Scholarships","Student Loans","Making College Affordable"]}]},
  {id:"insurance",title:"Insurance",type:"Course",subject:"Personal Finance",tag:"Personal Finance",desc:"Learn about home, renters, health, life, and disability insurance and how to protect yourself from insurance fraud.",duration:"3 hrs",lessons:7,level:"Intermediate",standards:"CEE · Jump$tart",color:"#00D5B0",icon:"circleCheck",units:[{id:"u1",label:"Insurance Essentials",modules:["Introduction","Home & Renters Insurance","Health & Life Insurance","Disability & Unemployment Insurance","Avoiding Insurance Fraud"]}]},
  {id:"taxes",title:"Taxes",type:"Course",subject:"Tax & Filing",tag:"Tax & Filing",desc:"Understand why we pay taxes, how they are collected, tax credits and deductions, and how to file using real tools like TurboTax.",duration:"3 hrs",lessons:6,level:"Beginner",standards:"CEE Aligned",color:"#C47A0A",icon:"invoice",units:[{id:"u1",label:"Tax Fundamentals",modules:["Introduction","Why We Pay Taxes","How Taxes Are Collected","Tax Credits & Deductions","Filing Your Return"]}]},
  {id:"economics",title:"Economics",type:"Course",subject:"Personal Finance",tag:"Personal Finance",desc:"Explore key economic concepts including supply and demand, inflation, and economic cycles.",duration:"3 hrs",lessons:6,level:"Intermediate",standards:"CEE Aligned",color:"#8FA9C4",icon:"chartLine",units:[{id:"u1",label:"Economics & You",modules:["Introduction","Supply, Demand & Inflation","Economic Cycles","Personal Finance During Inflation","Preparing for Economic Change"]}]},
  {id:"finfutures",title:"FinFutures",type:"Simulation",subject:"Personal Finance",tag:"Interactive",desc:"Real-life financial scenarios in an immersive college simulation. Students experience the true cost of college life.",duration:"8 hrs",lessons:6,level:"All Levels",standards:"CEE Aligned",color:"#00D5B0",icon:"chartLine",units:[{id:"u1",label:"College Life",modules:["Student Life Budget","Part-Time Work","Student Loans"]},{id:"u2",label:"Independence",modules:["First Apartment","Emergency Fund","Career Launch"]}]},
  {id:"taxcaster",title:"TaxCaster Simulation",type:"Simulation",subject:"Tax & Filing",tag:"1 Hour",desc:"Under an hour, students learn real tax concepts using TurboTax.",duration:"1 hr",lessons:4,level:"Beginner",standards:"CEE Aligned",color:"#C47A0A",icon:"receipt",units:[{id:"u1",label:"Tax Fundamentals",modules:["What Are Taxes?","Filing Status"]},{id:"u2",label:"Filing Your Return",modules:["Deductions & Credits","TaxCaster Walkthrough"]}]},
  {id:"prosperity",title:"Prosperity Quest",type:"Game",subject:"Personal Finance",tag:"Game",desc:"An online game teaching credit, loans, savings, and investments through engaging real-world choices.",duration:"45 min",lessons:1,level:"Beginner",standards:"CEE Aligned",color:"#2A9D00",icon:"trophy",units:[{id:"u1",label:"Full Game",modules:["Full game — play in browser"]}]},
  {id:"credit-climber-game",title:"Credit Climber",type:"Game",subject:"Personal Finance",tag:"Game",desc:"Students mentor a friend through real-world scenarios, experiencing the risk and reward of credit.",duration:"30 min",lessons:1,level:"Beginner",standards:"CEE Aligned",color:"#3D5A7A",icon:"growth",units:[{id:"u1",label:"Full Game",modules:["Full interactive game"]}]},
  {id:"money-magic-game",title:"Money Magic",type:"Game",subject:"Personal Finance",tag:"Game",desc:"Students guide Magician Enzo's financial decisions, practicing budgeting and managing spending vs. saving.",duration:"30 min",lessons:1,level:"Beginner",standards:"NGPF Aligned",color:"#2A9D00",icon:"trophy",units:[{id:"u1",label:"Full Game",modules:["Full interactive game"]}]},
  {id:"qbo-tutorial",title:"QuickBooks Setup & Walkthrough",type:"Video",subject:"Business Skills",tag:"How-To",desc:"Step-by-step video tutorials guiding educators and students through QuickBooks setup, account services, sales, and invoicing.",duration:"45 min",lessons:6,level:"Beginner",standards:"CTE Aligned",color:"#236CFF",icon:"briefcase",units:[{id:"u1",label:"All Videos",modules:["Portal Overview","Creating Accounts","Sales & Invoicing","Account Services","Reports Walkthrough","Certification Prep"]}]},
  {id:"educator-tour",title:"Curriculum Resources Tour",type:"Video",subject:null,tag:"Webinar",desc:"An expert-guided tour of Intuit for Education's comprehensive curriculum.",duration:"60 min",lessons:4,level:"All Levels",standards:"CEE Aligned",color:"#00254A",icon:"book",units:[{id:"u1",label:"All Videos",modules:["Platform Overview","Lesson Plans Deep Dive","Student Activities","Digital Tools Tour"]}]},
  {id:"educator-testimonials",title:"Educator Testimonials",type:"Video",subject:null,tag:"Inspiration",desc:"Hear directly from K-12 educators about resources and support that make Intuit for Education their preferred choice.",duration:"20 min",lessons:3,level:"All Levels",standards:"N/A",color:"#01892E",icon:"person2",units:[{id:"u1",label:"All Videos",modules:["Why Educators Choose I4E","Classroom Impact Stories","Student Success Moments"]}]},
  {id:"taxcaster-activity",title:"TaxCaster Activity",type:"Activity",subject:"Tax & Filing",tag:"Hands-On",desc:"Use TurboTax's TaxCaster to test real-life scenarios like getting a raise or going back to school.",duration:"45 min",lessons:1,level:"Beginner",standards:"CEE Aligned",color:"#C47A0A",icon:"receipt",units:[{id:"u1",label:"Activity",modules:["Full simulation activity"]}]},
  {id:"finsights",title:"Finsights Conversation Starters",type:"Activity",subject:"Personal Finance",tag:"Discussion",desc:"Standards-aligned conversation starters to spark meaningful discussions about financial habits and decision-making.",duration:"20 min",lessons:1,level:"All Levels",standards:"CEE · Jump$tart",color:"#00D5B0",icon:"send",units:[{id:"u1",label:"Activity",modules:["Full discussion activity"]}]},
  {id:"loan-calculator",title:"Business Loan Simulator",type:"Activity",subject:"Entrepreneurship",tag:"Hands-On",desc:"Students explore what it takes to start a small business using Intuit's loan and credit calculators.",duration:"30 min",lessons:1,level:"Intermediate",standards:"CTE · NFTE",color:"#236CFF",icon:"cash",units:[{id:"u1",label:"Activity",modules:["Full calculator activity"]}]},
  {id:"hour-of-finance",title:"Hour of Finance Challenge",type:"Activity",subject:"Personal Finance",tag:"Challenge",desc:"Intuit's annual classroom challenge. Students spend 30 to 60 minutes on engaging financial literacy games.",duration:"1 hr",lessons:1,level:"All Levels",standards:"CEE Aligned",color:"#01892E",icon:"star",units:[{id:"u1",label:"Activity",modules:["Full challenge activity"]}]}
];

const INIT_CLASSES=[
  {id:1,name:"Period 3 — Personal Finance",grade:"11th",students:28,active:3,progress:68},
  {id:2,name:"Accounting 101",grade:"12th",students:24,active:2,progress:82},
  {id:3,name:"Entrepreneurship Elective",grade:"10th",students:22,active:1,progress:55}
];
const INIT_STUDENTS=[
  {id:1,name:"Sarah Chen",mastery:94,completed:8,total:12,status:"excelling"},
  {id:2,name:"James Okafor",mastery:86,completed:9,total:12,status:"on-track"},
  {id:3,name:"Marcus Thomas",mastery:48,completed:5,total:12,status:"at-risk"},
  {id:4,name:"Aisha Kim",mastery:61,completed:7,total:12,status:"needs-support"},
  {id:5,name:"Leo Patel",mastery:78,completed:10,total:12,status:"on-track"}
];
const INIT_ASSIGNMENTS={
  1:[{id:101,course:"Importance of Financial Literacy",courseId:"financial-literacy",module:"Becoming Financially Literate",due:"Apr 2",completed:18,total:28},{id:102,course:"TaxCaster Simulation",courseId:"taxcaster",module:"Full Simulation",due:"Apr 5",completed:6,total:28}],
  2:[{id:103,course:"Banking",courseId:"banking",module:"Introduction to Banking",due:"Apr 8",completed:20,total:24}],
  3:[{id:104,course:"Money Mindsets",courseId:"money-mindsets",module:"Making Money Decisions",due:"Apr 10",completed:12,total:22},{id:105,course:"Budgeting",courseId:"budgeting",module:"Budgeting Basics",due:"Apr 15",completed:8,total:22}]
};
const INIT_COLLECTIONS=[
  {id:"c1",name:"Personal Finance Essentials",color:"#01892E",courses:["financial-literacy","budgeting","saving","credit"]},
  {id:"c2",name:"Tax & Simulation Bundle",color:"#C47A0A",courses:["taxes","taxcaster","taxcaster-activity"]}
];

const CT_VIDEO={type:"Video",icon:"▶",color:"#E53935",desc:"Intro video"};
const CT_SLIDE={type:"Slide Deck",icon:"◻",color:"#236CFF",desc:"Teacher presentation"};
const CT_SHEET={type:"Worksheet",icon:"✎",color:"#01892E",desc:"Student activity"};
const CT_GUIDE={type:"Teacher Guide",icon:"📋",color:"#3D5A7A",desc:"Lesson notes & talking points"};
const CT_QUIZ={type:"Quiz",icon:"◉",color:"#C47A0A",desc:"Check for understanding"};
const CONTENT_TYPES=[CT_VIDEO,CT_SLIDE,CT_SHEET,CT_GUIDE,CT_QUIZ];
function getModuleContent(i){return [[0,1,2,3,4],[0,1,2,4],[0,2,3],[1,2,4],[0,1,2,3],[0,2,4]][i%6].map(function(j){return CONTENT_TYPES[j];});}

let _toast=null;
function ToastProvider(props){
  const [toasts,setToasts]=useState([]);
  _toast=useCallback(function(msg,type){
    const t=type||"success";
    const id=Date.now();
    setToasts(function(prev){return [...prev,{id,msg,type:t}];});
    setTimeout(function(){setToasts(function(prev){return prev.filter(function(x){return x.id!==id;});});},2800);
  },[]);
  return(
    <>
      {props.children}
      <div style={{position:"fixed",bottom:24,right:24,zIndex:9999,display:"flex",flexDirection:"column",gap:8,pointerEvents:"none"}}>
        {toasts.map(function(t){
          const col=t.type==="success"?"#5BEF76":t.type==="error"?"#D93025":"#C47A0A";
          return(
            <div key={t.id} style={{background:"#000",color:"#fff",borderLeft:"3px solid "+col,borderRadius:6,padding:"11px 16px",fontSize:12.5,fontFamily:FONT,display:"flex",alignItems:"center",gap:10,boxShadow:"0 12px 32px rgba(0,0,0,0.4)"}}>
              <span style={{color:col}}>{t.type==="success"?"✓":"!"}</span>{t.msg}
            </div>
          );
        })}
      </div>
    </>
  );
}
function toast(msg,type){if(_toast)_toast(msg,type);}

const Badge=memo(function Badge(props){
  const label=props.label, color=props.color||T.muted, bg=props.bg, dot=props.dot;
  const bgColor=bg||(color+"12");
  return(
    <span style={{display:"inline-flex",alignItems:"center",gap:4,background:bgColor,color:color,borderRadius:4,padding:"2px 8px",fontSize:10.5,fontWeight:500,whiteSpace:"nowrap",fontFamily:FONT}}>
      {dot&&<span style={{width:5,height:5,borderRadius:"50%",background:color,flexShrink:0}}/>}{label}
    </span>
  );
});

const Btn=memo(function Btn(props){
  const children=props.children, v=props.v||"primary", onClick=props.onClick, sm=props.sm, full=props.full, disabled=props.disabled, sx=props.sx||{};
  const pad=sm?"7px 16px":"10px 24px";
  const fs=sm?12:13;
  const w=full?"100%":"auto";
  const base={borderRadius:6,fontWeight:500,transition:"all .15s",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:6,padding:pad,fontSize:fs,width:w,opacity:disabled?0.5:1,cursor:disabled?"not-allowed":"pointer",border:"none",fontFamily:FONT};
  const vs={
    primary:{background:T.kiwiBright,color:T.midnight},
    dark:{background:T.midnight,color:"#fff"},
    outline:{background:"transparent",color:T.midnight,border:"1.5px solid "+T.midnight,padding:sm?"6px 15px":"9px 23px"},
    ghost:{background:"transparent",color:T.muted},
    danger:{background:"rgba(217,48,37,0.06)",color:T.error,border:"1px solid rgba(217,48,37,0.2)"}
  };
  return <button disabled={disabled} onClick={onClick} style={{...base,...(vs[v]||vs.primary),...sx}}>{children}</button>;
});

function Lbl(props){
  const sx=props.sx||{};
  return <div style={{fontSize:10,color:T.faint,textTransform:"uppercase",letterSpacing:"1.6px",fontWeight:500,fontFamily:FONT,...sx}}>{props.children}</div>;
}

function ProgressBar(props){
  const pct=props.pct, color=props.color||T.qboTeal, h=props.h||4;
  return(
    <div style={{background:T.greyMid,borderRadius:100,height:h,overflow:"hidden"}}>
      <div style={{width:pct+"%",height:"100%",background:color,borderRadius:100,transition:"width .8s ease"}}/>
    </div>
  );
}

function StatCard(props){
  const [hov,setHov]=useState(false);
  const onClick=props.onClick;
  return(
    <div onClick={onClick} onMouseEnter={function(){setHov(true);}} onMouseLeave={function(){setHov(false);}}
      style={{flex:1,minWidth:200,background:"#fff",borderRadius:10,padding:"14px 16px",border:"1px solid #E2E9ED",cursor:onClick?"pointer":"default",transition:"box-shadow .15s,transform .15s",boxShadow:hov?"0 4px 16px rgba(0,37,74,0.1)":"none",transform:(hov&&onClick)?"translateY(-2px)":"translateY(0)"}}>
      {props.children}
    </div>
  );
}

function Sparkline(props){
  const id=props.id||"spark";
  const fillUrl="url(#"+id+")";
  return(
    <svg width="100%" height="40" viewBox="0 0 160 40" preserveAspectRatio="none">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00B8A3" stopOpacity="0.2"/>
          <stop offset="100%" stopColor="#00B8A3" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d="M0 32 L20 30 L40 28 L60 26 L80 24 L100 22 L120 18 L140 14 L160 10" fill="none" stroke="#00B8A3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M0 32 L20 30 L40 28 L60 26 L80 24 L100 22 L120 18 L140 14 L160 10 L160 40 L0 40 Z" fill={fillUrl}/>
      <circle cx="160" cy="10" r="3" fill="#00B8A3"/>
    </svg>
  );
}

function EmptyState(props){
  const icon=props.icon, emoji=props.emoji, title=props.title, desc=props.desc, action=props.action, actionLabel=props.actionLabel, secondaryAction=props.secondaryAction, secondaryLabel=props.secondaryLabel;
  return(
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"56px 32px",textAlign:"center",maxWidth:420,margin:"0 auto"}}>
      <div style={{width:64,height:64,borderRadius:16,background:T.greyPale,border:"1px solid #E2E9ED",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20,fontSize:28}}>
        {emoji||<Icon name={icon||"book"} size={28} color={T.faint}/>}
      </div>
      <div style={{fontSize:15,fontWeight:500,color:T.midnight,fontFamily:FONT,marginBottom:8}}>{title}</div>
      <p style={{fontSize:13,color:T.muted,fontFamily:FONT,lineHeight:1.65,marginBottom:24}}>{desc}</p>
      {action&&<button onClick={action} style={{padding:"10px 24px",borderRadius:6,background:T.midnight,color:"#fff",border:"none",fontSize:13,fontWeight:500,cursor:"pointer",fontFamily:FONT,marginBottom:secondaryAction?10:0}}>{actionLabel}</button>}
      {secondaryAction&&<button onClick={secondaryAction} style={{padding:"8px 20px",borderRadius:6,background:"transparent",color:T.muted,border:"1px solid #E2E9ED",fontSize:12,cursor:"pointer",fontFamily:FONT}}>{secondaryLabel}</button>}
    </div>
  );
}

function CourseCard(props){
  const course=props.course, onClick=props.onClick, onAssigned=props.onAssigned, allClasses=props.allClasses, savedIds=props.savedIds, onToggleSave=props.onToggleSave;
  const [hov,setHov]=useState(false);
  const [modal,setModal]=useState(false);
  const isVideo=course.type==="Video";
  const isGame=course.type==="Game";
  const typeColors={Course:T.midnight,Simulation:T.mint,Game:T.kiwi,Video:T.blue,Activity:T.warning};
  const typeColor=typeColors[course.type]||T.muted;
  const isSaved=savedIds&&savedIds.includes(course.id);
  return(
    <>
      {modal&&<AssignModal course={course} onClose={function(){setModal(false);}} onAssigned={onAssigned} allClasses={allClasses}/>}
      <div style={{borderRadius:10,cursor:"pointer",border:"1px solid #E2E9ED",boxShadow:hov?"0 6px 24px rgba(0,37,74,0.09)":"none",transition:"box-shadow .2s,transform .2s",transform:hov?"translateY(-2px)":"none",background:"#fff",overflow:"hidden"}}
        onClick={onClick} onMouseEnter={function(){setHov(true);}} onMouseLeave={function(){setHov(false);}}>
        <div style={{position:"relative",width:"100%",paddingTop:"56.25%",overflow:"hidden"}}>
          <CourseThumbnail course={course}/>
          <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,0.5) 0%,transparent 55%)"}}/>
          <div style={{position:"absolute",top:8,left:8,background:typeColor,color:"#fff",fontSize:9.5,fontFamily:FONT,padding:"2px 8px",borderRadius:4,fontWeight:600,letterSpacing:".4px",textTransform:"uppercase"}}>{course.type}</div>
          <div style={{position:"absolute",bottom:8,right:8,background:"rgba(0,0,0,0.65)",color:"#fff",fontSize:10,fontFamily:FONT,padding:"2px 7px",borderRadius:4,fontWeight:500}}>{course.duration}</div>
          {onToggleSave&&(
            <button onClick={function(e){e.stopPropagation();onToggleSave(course.id);}} style={{position:"absolute",top:8,right:8,width:28,height:28,borderRadius:6,background:"rgba(0,0,0,0.35)",border:"none",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}} title={isSaved?"Remove from saved":"Save"}>
              <Icon name="star" size={13} color={isSaved?"#FFD700":"rgba(255,255,255,0.7)"}/>
            </button>
          )}
          {(isVideo||isGame)&&(
            <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:44,height:44,borderRadius:"50%",background:"rgba(255,255,255,0.18)",backdropFilter:"blur(4px)",display:"flex",alignItems:"center",justifyContent:"center",border:"2px solid rgba(255,255,255,0.45)"}}>
              <span style={{fontSize:16,color:"#fff",marginLeft:isVideo?3:0}}>{isVideo?"▶":"🎮"}</span>
            </div>
          )}
          {!isVideo&&!isGame&&(
            <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:40,height:40,borderRadius:"50%",background:"rgba(255,255,255,0.15)",backdropFilter:"blur(4px)",display:"flex",alignItems:"center",justifyContent:"center",border:"2px solid rgba(255,255,255,0.4)"}}>
              <Icon name={course.icon} size={16} color="#fff"/>
            </div>
          )}
        </div>
        <div style={{padding:"14px 16px"}}>
          <h3 style={{fontSize:13.5,fontWeight:500,color:T.midnight,fontFamily:FONT,marginBottom:5}}>{course.title}</h3>
          <p style={{fontSize:11.5,color:T.muted,lineHeight:1.6,fontFamily:FONT,marginBottom:12,fontWeight:400}}>{course.desc}</p>
          <div style={{display:"flex",gap:12,fontSize:11,color:T.muted,fontFamily:FONT,marginBottom:12}}>
            <span style={{display:"flex",alignItems:"center",gap:4}}><Icon name="book" size={12} color={T.muted}/>{course.lessons} {course.type==="Course"?"lessons":"items"}</span>
            <span>{course.level}</span>
          </div>
          <Btn v="dark" full sm onClick={function(e){e.stopPropagation();setModal(true);}} sx={{borderRadius:5}}>+ Assign to Class</Btn>
        </div>
      </div>
    </>
  );
}

function StudentPanel(props){
  const student=props.student, clsName=props.clsName, onClose=props.onClose, onRemove=props.onRemove;
  const [confirmRemove,setConfirmRemove]=useState(false);
  const statusColors={excelling:"#01892E","on-track":"#236CFF","needs-support":"#C47A0A",new:"#236CFF"};
  const sc=statusColors[student.status]||"#D93025";
  const initials=student.name.split(" ").map(function(n){return n[0];}).join("");
  const ACTIVITY=[
    {action:"Completed quiz",detail:"Budgeting · Quiz",time:"2h ago",icon:"circleCheck",color:"#01892E"},
    {action:"Watched video",detail:"Financial Literacy · Intro Video",time:"Yesterday",icon:"book",color:"#236CFF"},
    {action:"Opened worksheet",detail:"Credit · Worksheet",time:"2 days ago",icon:"edit",color:"#3D5A7A"},
    {action:"Started unit",detail:"Saving",time:"3 days ago",icon:"arrowRight",color:"#8FA9C4"},
  ];
  const CPROG=[
    {name:"Importance of Financial Literacy",pct:student.mastery,color:T.qboTeal},
    {name:"TaxCaster Simulation",pct:Math.round(student.mastery*0.6),color:T.qboBlue},
  ];
  const mastColor=student.mastery>75?T.qboTeal:student.mastery>50?T.qboBlue:T.qboPurple;
  return(
    <div style={{position:"fixed",inset:0,zIndex:500,display:"flex",justifyContent:"flex-end"}}>
      <div onClick={onClose} style={{position:"absolute",inset:0,background:"rgba(0,25,50,0.2)"}}/>
      <div style={{position:"relative",width:340,background:"#fff",borderLeft:"1px solid #E2E9ED",display:"flex",flexDirection:"column",boxShadow:"-8px 0 32px rgba(0,37,74,0.12)",animation:"slideInPanel .2s ease",zIndex:1}}>
        <div style={{padding:"20px",borderBottom:"1px solid #E2E9ED",flexShrink:0}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
            <div style={{display:"flex",alignItems:"center",gap:12}}>
              <div style={{width:44,height:44,borderRadius:12,background:sc+"14",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:600,color:sc,fontFamily:FONT,flexShrink:0}}>{initials}</div>
              <div><div style={{fontSize:14,fontWeight:500,color:T.midnight,fontFamily:FONT}}>{student.name}</div><div style={{fontSize:11,color:T.muted,fontFamily:FONT,marginTop:2}}>{clsName}</div></div>
            </div>
            <button onClick={onClose} style={{background:"transparent",border:"1px solid #E2E9ED",borderRadius:5,width:28,height:28,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}><Icon name="closeX" size={11} color={T.faint}/></button>
          </div>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            <Badge label={student.status.replace("-"," ")} color={sc} dot/>
            <Badge label={student.completed+"/"+student.total+" lessons"} color={T.faint}/>
            <Badge label="Active 2h ago" color={T.faint}/>
          </div>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"16px 20px",display:"flex",flexDirection:"column",gap:20}}>
          <div>
            <Lbl sx={{marginBottom:10}}>Overall Mastery</Lbl>
            <div style={{display:"flex",alignItems:"flex-end",gap:6,marginBottom:8}}>
              <span style={{fontSize:36,fontWeight:300,color:mastColor,fontFamily:FONT,letterSpacing:"-1px",lineHeight:1}}>{student.mastery}%</span>
              <span style={{fontSize:11,color:T.kiwi,fontFamily:FONT,marginBottom:6}}>+4% this week</span>
            </div>
            <ProgressBar pct={student.mastery} color={mastColor} h={6}/>
          </div>
          <div>
            <Lbl sx={{marginBottom:10}}>Course Progress</Lbl>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {CPROG.map(function(c,i){
                const pc=c.pct>75?T.qboTeal:c.pct>50?T.qboBlue:T.qboPurple;
                return(
                  <div key={i} style={{background:T.greyPale,borderRadius:7,padding:"12px 14px"}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:7}}>
                      <span style={{fontSize:12,color:T.midnight,fontFamily:FONT,fontWeight:500}}>{c.name}</span>
                      <span style={{fontSize:11,color:T.muted,fontFamily:FONT}}>{c.pct}%</span>
                    </div>
                    <ProgressBar pct={c.pct} color={pc} h={4}/>
                  </div>
                );
              })}
            </div>
          </div>
          <div>
            <Lbl sx={{marginBottom:10}}>Recent Activity</Lbl>
            <div style={{display:"flex",flexDirection:"column"}}>
              {ACTIVITY.map(function(a,i){
                return(
                  <div key={i} style={{display:"flex",gap:10,padding:"10px 0",borderBottom:i<ACTIVITY.length-1?"1px solid #E2E9ED":"none",alignItems:"flex-start"}}>
                    <div style={{width:26,height:26,borderRadius:6,background:a.color+"12",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1}}><Icon name={a.icon} size={12} color={a.color}/></div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontSize:12,color:T.midnight,fontFamily:FONT,fontWeight:500}}>{a.action}</div>
                      <div style={{fontSize:11,color:T.muted,fontFamily:FONT,marginTop:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{a.detail}</div>
                    </div>
                    <span style={{fontSize:10,color:T.muted,fontFamily:FONT,flexShrink:0,marginTop:2}}>{a.time}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div style={{padding:"14px 20px",borderTop:"1px solid #E2E9ED",display:"flex",flexDirection:"column",gap:8,flexShrink:0}}>
          {(student.status==="at-risk"||student.status==="needs-support")&&(
            <Btn v="dark" full onClick={function(){toast("Intervention assigned to "+student.name);}} sx={{borderRadius:6,gap:7}}>
              <Icon name="notification" size={13} color={T.kiwiBright}/> Assign Intervention
            </Btn>
          )}
          <Btn v="outline" full sm onClick={function(){toast("Reminder sent to "+student.name);}} sx={{borderRadius:6,gap:7}}>
            <Icon name="send" size={12} color={T.midnight}/> Send Reminder
          </Btn>
          {!confirmRemove?(
            <button onClick={function(){setConfirmRemove(true);}} style={{width:"100%",padding:"8px",borderRadius:6,background:"transparent",border:"none",fontSize:12,color:T.faint,cursor:"pointer",fontFamily:FONT,display:"flex",alignItems:"center",justifyContent:"center",gap:5}}
              onMouseEnter={function(e){e.currentTarget.style.color=T.error;}} onMouseLeave={function(e){e.currentTarget.style.color=T.faint;}}>
              <Icon name="closeX" size={11} color="currentColor"/> Remove from class
            </button>
          ):(
            <div style={{background:"rgba(217,48,37,0.04)",border:"1px solid rgba(217,48,37,0.18)",borderRadius:8,padding:"12px 14px"}}>
              <div style={{fontSize:12.5,fontWeight:500,color:T.midnight,fontFamily:FONT,marginBottom:3}}>Remove {student.name}?</div>
              <div style={{fontSize:11.5,color:T.muted,fontFamily:FONT,marginBottom:12,lineHeight:1.5}}>They will be removed from {clsName}. This cannot be undone.</div>
              <div style={{display:"flex",gap:7}}>
                <button onClick={function(){onRemove(student.id);onClose();toast(student.name+" removed","warning");}} style={{flex:1,padding:"8px",borderRadius:5,background:T.error,color:"#fff",border:"none",fontSize:12,cursor:"pointer",fontFamily:FONT,fontWeight:500}}>Remove</button>
                <button onClick={function(){setConfirmRemove(false);}} style={{flex:1,padding:"8px",borderRadius:5,background:"transparent",color:T.muted,border:"1px solid #E2E9ED",fontSize:12,cursor:"pointer",fontFamily:FONT}}>Cancel</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function LMSConnectModal(props){
  const integration=props.integration, onClose=props.onClose, onConnected=props.onConnected;
  const [step,setStep]=useState(1);
  const logoMap={"Google Classroom":<GoogleClassroomLogo size={48}/>,"Canvas LMS":<CanvasLogo size={48}/>,"Clever SSO":<CleverLogo size={48}/>};
  const PERMS=[{icon:"person2",label:"Roster access",desc:"Import student names and emails"},{icon:"book",label:"Class data",desc:"Sync class names, grade levels, and course assignments"},{icon:"progressBars",label:"Assignment sync",desc:"Push assignments and track completion status"}];
  useEffect(function(){if(step===2){const t=setTimeout(function(){setStep(3);},2200);return function(){clearTimeout(t);};};},[step]);
  return(
    <div onClick={step===2?null:onClose} style={{position:"fixed",inset:0,background:"rgba(0,25,50,0.45)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(2px)"}}>
      <div onClick={function(e){e.stopPropagation();}} style={{background:"#fff",borderRadius:12,width:460,boxShadow:"0 24px 64px rgba(0,25,50,0.25)",overflow:"hidden",fontFamily:FONT}}>
        {step===1&&(
          <>
            <div style={{padding:"28px 28px 24px",borderBottom:"1px solid #E2E9ED"}}>
              <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:20}}>
                <div style={{flexShrink:0}}>{logoMap[integration.name]}</div>
                <div><div style={{fontSize:16,fontWeight:500,color:T.midnight,marginBottom:4}}>Connect {integration.name}</div><div style={{fontSize:12,color:T.muted,lineHeight:1.5}}>Intuit for Education will request the following permissions.</div></div>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:10}}>
                {PERMS.map(function(p,i){
                  return(
                    <div key={i} style={{display:"flex",alignItems:"flex-start",gap:12,padding:"12px 14px",background:T.bg,borderRadius:8,border:"1px solid #E2E9ED"}}>
                      <div style={{width:32,height:32,borderRadius:8,background:T.kiwi+"14",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name={p.icon} size={15} color={T.kiwi}/></div>
                      <div style={{flex:1}}><div style={{fontSize:13,fontWeight:500,color:T.midnight,marginBottom:2}}>{p.label}</div><div style={{fontSize:11.5,color:T.muted}}>{p.desc}</div></div>
                      <Icon name="circleCheck" size={16} color={T.kiwi}/>
                    </div>
                  );
                })}
              </div>
            </div>
            <div style={{padding:"20px 28px",display:"flex",flexDirection:"column",gap:10}}>
              <div style={{padding:"10px 14px",background:T.blue+"08",border:"1px solid "+T.blue+"22",borderRadius:7,fontSize:11.5,color:T.muted}}>Your data is encrypted and never shared with third parties.</div>
              <button onClick={function(){setStep(2);}} style={{width:"100%",padding:"12px",borderRadius:6,background:T.midnight,color:"#fff",border:"none",fontSize:13,fontWeight:500,cursor:"pointer",fontFamily:FONT}}>Continue to {integration.name}</button>
              <button onClick={onClose} style={{width:"100%",padding:"9px",borderRadius:6,background:"transparent",color:T.muted,border:"1px solid #E2E9ED",fontSize:12,cursor:"pointer",fontFamily:FONT}}>Cancel</button>
            </div>
          </>
        )}
        {step===2&&(
          <div style={{padding:"56px 28px",display:"flex",flexDirection:"column",alignItems:"center",gap:20}}>
            <div style={{position:"relative",width:72,height:72}}>
              <div style={{position:"absolute",inset:0,borderRadius:"50%",border:"3px solid "+T.greyMid}}/>
              <div style={{position:"absolute",inset:0,borderRadius:"50%",border:"3px solid transparent",borderTopColor:T.blue,animation:"spin .8s linear infinite"}}/>
              <div style={{position:"absolute",inset:12,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>{integration.name==="Google Classroom"?"🏫":integration.name==="Canvas LMS"?"🎨":"🔑"}</div>
            </div>
            <div style={{textAlign:"center"}}><div style={{fontSize:15,fontWeight:500,color:T.midnight,marginBottom:6}}>Connecting to {integration.name}…</div><div style={{fontSize:12,color:T.muted}}>Authenticating and importing class data.</div></div>
          </div>
        )}
        {step===3&&(
          <>
            <div style={{padding:"32px 28px 24px",borderBottom:"1px solid #E2E9ED",display:"flex",flexDirection:"column",alignItems:"center",gap:16}}>
              <div style={{width:56,height:56,borderRadius:"50%",background:T.kiwiPale,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="circleCheck" size={28} color={T.kiwi}/></div>
              <div style={{textAlign:"center"}}><div style={{fontSize:16,fontWeight:500,color:T.midnight,marginBottom:6}}>{integration.name} connected!</div><div style={{fontSize:12,color:T.muted,lineHeight:1.6}}>Your classes and students have been imported successfully.</div></div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,width:"100%"}}>
                {[{v:3,l:"Classes imported"},{v:74,l:"Students synced"},{v:5,l:"Assignments found"}].map(function(s,i){
                  return(
                    <div key={i} style={{background:T.bg,borderRadius:8,padding:"14px 12px",textAlign:"center",border:"1px solid #E2E9ED"}}>
                      <div style={{fontSize:24,fontWeight:400,color:T.kiwi,fontFamily:FONT}}>{s.v}</div>
                      <div style={{fontSize:10.5,color:T.muted,marginTop:3,lineHeight:1.4}}>{s.l}</div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div style={{padding:"20px 28px",display:"flex",flexDirection:"column",gap:10}}>
              <div style={{padding:"10px 14px",background:T.kiwiPale,border:"1px solid "+T.kiwi+"33",borderRadius:7,fontSize:11.5,color:T.kiwi,display:"flex",alignItems:"center",gap:8}}><Icon name="circleCheck" size={13} color={T.kiwi}/>Rosters will auto-sync every 24 hours.</div>
              <button onClick={function(){onConnected();onClose();toast(integration.name+" connected");}} style={{width:"100%",padding:"12px",borderRadius:6,background:T.midnight,color:"#fff",border:"none",fontSize:13,fontWeight:500,cursor:"pointer",fontFamily:FONT}}>Done — Go to My Classes</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function CreateClassModal(props){
  const onClose=props.onClose, onCreated=props.onCreated;
  const [step,setStep]=useState(1);
  const [name,setName]=useState("");
  const [grade,setGrade]=useState("9th");
  const [subject,setSubject]=useState("Personal Finance");
  const [done,setDone]=useState(false);
  const grades=["6th","7th","8th","9th","10th","11th","12th"];
  const subjects=["Personal Finance","Business Skills","Entrepreneurship","Accounting","Economics","Other"];
  function handleCreate(){
    setDone(true);
    const nc={id:Date.now(),name:name||"New Class",grade,subject,students:0,active:0,progress:0};
    setTimeout(function(){if(onCreated)onCreated(nc);toast((name||"New Class")+" created");onClose();},900);
  }
  return(
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,25,50,0.45)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(2px)"}}>
      <div onClick={function(e){e.stopPropagation();}} style={{background:"#fff",borderRadius:12,width:460,boxShadow:"0 24px 64px rgba(0,25,50,0.25)",overflow:"hidden",fontFamily:FONT}}>
        <div style={{padding:"20px 24px 16px",borderBottom:"1px solid #E2E9ED",display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12}}>
          <div>
            <div style={{fontSize:15,fontWeight:500,color:T.midnight,marginBottom:8}}>Create a New Class</div>
            <div style={{display:"flex",alignItems:"center",gap:6}}>
              {[1,2].map(function(s){
                return(
                  <div key={s} style={{display:"flex",alignItems:"center",gap:6}}>
                    <div style={{width:20,height:20,borderRadius:"50%",background:step>=s?T.midnight:"#E2E9ED",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:step>=s?"#fff":T.faint,fontWeight:600}}>{s}</div>
                    <span style={{fontSize:11,color:step===s?T.midnight:T.faint,fontFamily:FONT,fontWeight:step===s?500:400}}>{s===1?"Class Details":"Add Students"}</span>
                    {s===1&&<div style={{width:24,height:1,background:"#E2E9ED",margin:"0 2px"}}/>}
                  </div>
                );
              })}
            </div>
          </div>
          <button onClick={onClose} style={{background:"transparent",border:"1px solid #E2E9ED",borderRadius:5,width:28,height:28,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}><Icon name="closeX" size={11} color={T.faint}/></button>
        </div>
        {step===1&&(
          <div style={{padding:"20px 24px",display:"flex",flexDirection:"column",gap:16}}>
            <div><Lbl sx={{marginBottom:6}}>Class Name</Lbl>
              <input value={name} onChange={function(e){setName(e.target.value);}} placeholder="e.g. Period 3 — Personal Finance" autoFocus style={{width:"100%",background:"#fff",border:"1.5px solid #E2E9ED",borderRadius:6,color:T.midnight,padding:"10px 12px",fontSize:13,fontFamily:FONT,outline:"none",boxSizing:"border-box"}}/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <div><Lbl sx={{marginBottom:6}}>Grade Level</Lbl><select value={grade} onChange={function(e){setGrade(e.target.value);}} style={{width:"100%",background:"#fff",border:"1.5px solid #E2E9ED",borderRadius:6,color:T.midnight,padding:"10px 12px",fontSize:13,fontFamily:FONT,outline:"none"}}>{grades.map(function(g){return <option key={g}>{g}</option>;})}</select></div>
              <div><Lbl sx={{marginBottom:6}}>Subject</Lbl><select value={subject} onChange={function(e){setSubject(e.target.value);}} style={{width:"100%",background:"#fff",border:"1.5px solid #E2E9ED",borderRadius:6,color:T.midnight,padding:"10px 12px",fontSize:13,fontFamily:FONT,outline:"none"}}>{subjects.map(function(s){return <option key={s}>{s}</option>;})}</select></div>
            </div>
          </div>
        )}
        {step===2&&!done&&(
          <div style={{padding:"20px 24px",display:"flex",flexDirection:"column",gap:10}}>
            <p style={{fontSize:13,color:T.muted,lineHeight:1.65,marginBottom:4}}>Connect a platform to import your roster, or skip and add students manually later.</p>
            {[{logo:<GoogleClassroomLogo size={36}/>,name:"Google Classroom",connected:true},{logo:<CleverLogo size={36}/>,name:"Clever SSO",connected:false},{logo:<CanvasLogo size={36}/>,name:"Canvas LMS",connected:true}].map(function(src,i){
              return(
                <div key={i} onClick={handleCreate} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 14px",borderRadius:8,border:"1.5px solid "+(src.connected?T.midnight:"#E2E9ED"),cursor:"pointer"}} onMouseEnter={function(e){e.currentTarget.style.background="rgba(0,37,74,0.03)";}} onMouseLeave={function(e){e.currentTarget.style.background="transparent";}}>
                  {src.logo}
                  <div style={{flex:1}}><div style={{fontSize:13,fontWeight:500,color:T.midnight,display:"flex",alignItems:"center",gap:7}}>{src.name}{src.connected&&<Badge label="Connected" color={T.kiwi} dot/>}</div></div>
                  <Icon name="chevronRight" size={12} color={T.faint}/>
                </div>
              );
            })}
            <button onClick={handleCreate} style={{width:"100%",padding:"11px",borderRadius:6,background:"transparent",color:T.muted,border:"1px solid #E2E9ED",fontSize:12.5,cursor:"pointer",fontFamily:FONT}}>Skip for now</button>
          </div>
        )}
        {done&&<div style={{padding:"32px 24px",display:"flex",flexDirection:"column",alignItems:"center",gap:12}}><div style={{width:48,height:48,borderRadius:"50%",background:T.kiwiPale,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="circleCheck" size={24} color={T.kiwi}/></div><div style={{fontSize:15,fontWeight:500,color:T.midnight}}>{name} created!</div></div>}
        {!done&&(
          <div style={{padding:"0 24px 20px",display:"flex",gap:8}}>
            {step===2&&<button onClick={function(){setStep(1);}} style={{flex:1,padding:"10px",borderRadius:6,background:"transparent",color:T.muted,border:"1px solid #E2E9ED",fontSize:13,cursor:"pointer",fontFamily:FONT,display:"flex",alignItems:"center",justifyContent:"center",gap:6}}><Icon name="chevronLeft" size={12} color={T.muted}/> Back</button>}
            {step===1&&<button onClick={function(){if(name.trim())setStep(2);}} disabled={!name.trim()} style={{flex:1,padding:"10px",borderRadius:6,background:name.trim()?T.midnight:"rgba(0,37,74,0.1)",color:name.trim()?"#fff":T.faint,border:"none",fontSize:13,fontWeight:500,cursor:name.trim()?"pointer":"not-allowed",fontFamily:FONT}}>Continue</button>}
          </div>
        )}
      </div>
    </div>
  );
}

function AddStudentModal(props){
  const cls=props.cls, onClose=props.onClose, onStudentsAdded=props.onStudentsAdded;
  const [mode,setMode]=useState("single");
  const [firstName,setFirstName]=useState("");
  const [lastName,setLastName]=useState("");
  const [email,setEmail]=useState("");
  const [csvText,setCsvText]=useState("");
  const [csvPreview,setCsvPreview]=useState([]);
  const [csvError,setCsvError]=useState("");
  const [done,setDone]=useState(false);
  function parseCSV(text){
    setCsvError("");
    const lines=text.trim().split("\n").filter(function(l){return l.trim();});
    if(!lines.length){setCsvPreview([]);return;}
    const parsed=lines.map(function(line,i){const parts=line.split(",").map(function(p){return p.trim().replace(/^"|"$/g,"");});if(!parts[0])return null;return{id:Date.now()+i,name:(parts[0]+" "+(parts[1]||"")).trim(),email:parts[2]||"",mastery:0,completed:0,total:12,status:"new"};}).filter(Boolean);
    if(!parsed.length){setCsvError("No valid rows found.");return;}
    setCsvPreview(parsed);
  }
  function handleAdd(){
    if(mode==="single"){if(!firstName.trim())return;onStudentsAdded([{id:Date.now(),name:(firstName+" "+lastName).trim(),email,mastery:0,completed:0,total:12,status:"new"}]);}
    else{if(!csvPreview.length)return;onStudentsAdded(csvPreview);}
    setDone(true);
    const count=mode==="single"?1:csvPreview.length;
    setTimeout(function(){toast(count+" student"+(count>1?"s":"")+" added");onClose();},800);
  }
  const canSubmit=mode==="single"?firstName.trim().length>0:csvPreview.length>0;
  return(
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,25,50,0.45)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(2px)"}}>
      <div onClick={function(e){e.stopPropagation();}} style={{background:"#fff",borderRadius:12,width:480,maxHeight:"90vh",overflowY:"auto",boxShadow:"0 24px 64px rgba(0,25,50,0.25)",fontFamily:FONT}}>
        <div style={{padding:"20px 24px 16px",borderBottom:"1px solid #E2E9ED",display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12,position:"sticky",top:0,background:"#fff",zIndex:1}}>
          <div><div style={{fontSize:15,fontWeight:500,color:T.midnight,marginBottom:3}}>Add Students</div><div style={{fontSize:12,color:T.muted}}>{cls.name}</div></div>
          <button onClick={onClose} style={{background:"transparent",border:"1px solid #E2E9ED",borderRadius:5,width:28,height:28,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}><Icon name="closeX" size={11} color={T.faint}/></button>
        </div>
        <div style={{padding:"16px 24px 0"}}>
          <div style={{display:"flex",gap:2,background:T.greyPale,padding:3,borderRadius:7,border:"1px solid #E2E9ED",width:"fit-content"}}>
            {[{id:"single",label:"Add One"},{id:"csv",label:"Import CSV"}].map(function(m){
              return <button key={m.id} onClick={function(){setMode(m.id);setCsvError("");}} style={{padding:"6px 18px",borderRadius:5,fontSize:12,fontWeight:mode===m.id?500:400,background:mode===m.id?T.midnight:"transparent",color:mode===m.id?"#fff":T.muted,border:"none",cursor:"pointer",fontFamily:FONT}}>{m.label}</button>;
            })}
          </div>
        </div>
        {mode==="single"&&!done&&(
          <div style={{padding:"16px 24px",display:"flex",flexDirection:"column",gap:14}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <div><Lbl sx={{marginBottom:6}}>First Name</Lbl><input value={firstName} onChange={function(e){setFirstName(e.target.value);}} placeholder="Sarah" autoFocus style={{width:"100%",background:"#fff",border:"1.5px solid #E2E9ED",borderRadius:6,color:T.midnight,padding:"9px 12px",fontSize:13,fontFamily:FONT,outline:"none",boxSizing:"border-box"}}/></div>
              <div><Lbl sx={{marginBottom:6}}>Last Name</Lbl><input value={lastName} onChange={function(e){setLastName(e.target.value);}} placeholder="Chen" style={{width:"100%",background:"#fff",border:"1.5px solid #E2E9ED",borderRadius:6,color:T.midnight,padding:"9px 12px",fontSize:13,fontFamily:FONT,outline:"none",boxSizing:"border-box"}}/></div>
            </div>
            <div><Lbl sx={{marginBottom:6}}>Email (optional)</Lbl><input value={email} onChange={function(e){setEmail(e.target.value);}} placeholder="student@school.edu" style={{width:"100%",background:"#fff",border:"1.5px solid #E2E9ED",borderRadius:6,color:T.midnight,padding:"9px 12px",fontSize:13,fontFamily:FONT,outline:"none",boxSizing:"border-box"}}/></div>
          </div>
        )}
        {mode==="csv"&&!done&&(
          <div style={{padding:"16px 24px",display:"flex",flexDirection:"column",gap:14}}>
            <div style={{background:T.greyPale,borderRadius:8,padding:"12px 14px",border:"1px solid #E2E9ED"}}><div style={{fontFamily:"monospace",fontSize:11,color:T.blue}}>FirstName, LastName, Email (optional)</div></div>
            <textarea value={csvText} onChange={function(e){setCsvText(e.target.value);parseCSV(e.target.value);}} rows={5} style={{width:"100%",background:"#fff",border:"1.5px solid #E2E9ED",borderRadius:6,color:T.midnight,padding:"10px 12px",fontSize:12,fontFamily:"monospace",outline:"none",resize:"vertical",boxSizing:"border-box"}}/>
            {csvError&&<div style={{background:"rgba(217,48,37,0.06)",border:"1px solid rgba(217,48,37,0.2)",borderRadius:6,padding:"10px 12px",fontSize:12,color:T.error}}>{csvError}</div>}
          </div>
        )}
        {done&&<div style={{padding:"32px 24px",display:"flex",flexDirection:"column",alignItems:"center",gap:12}}><div style={{width:48,height:48,borderRadius:"50%",background:T.kiwiPale,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="circleCheck" size={24} color={T.kiwi}/></div><div style={{fontSize:15,fontWeight:500,color:T.midnight}}>Students added!</div></div>}
        {!done&&(
          <div style={{padding:"0 24px 20px",display:"flex",gap:8}}>
            <button onClick={handleAdd} disabled={!canSubmit} style={{flex:1,padding:"10px",borderRadius:6,background:canSubmit?T.midnight:"rgba(0,37,74,0.1)",color:canSubmit?"#fff":T.faint,border:"none",fontSize:13,fontWeight:500,cursor:canSubmit?"pointer":"not-allowed",fontFamily:FONT}}>{mode==="single"?"Add Student":"Import Students"}</button>
            <button onClick={onClose} style={{padding:"10px 20px",borderRadius:6,background:"transparent",color:T.muted,border:"1px solid #E2E9ED",fontSize:13,cursor:"pointer",fontFamily:FONT}}>Cancel</button>
          </div>
        )}
      </div>
    </div>
  );
}

function AssignModal(props){
  const course=props.course, classId=props.classId, label=props.label, onClose=props.onClose, onAssigned=props.onAssigned, allClasses=props.allClasses;
  const classes=allClasses||INIT_CLASSES;
  const [selCourse,setSelCourse]=useState(course?course.id:COURSES[0].id);
  const [selClasses,setSelClasses]=useState(classId?[classId]:classes.map(function(c){return c.id;}));
  const [due,setDue]=useState("");
  const [done,setDone]=useState(false);
  const [search,setSearch]=useState("");
  const [expanded,setExpanded]=useState(false);
  const rc=course||COURSES.find(function(c){return c.id===selCourse;});
  const allChecked=selClasses.length===classes.length;
  const someChecked=selClasses.length>0&&!allChecked;
  const filtered=classes.filter(function(c){return !search||c.name.toLowerCase().includes(search.toLowerCase());});
  const COLLAPSE_THRESHOLD=4;
  const shouldCollapse=selClasses.length>=COLLAPSE_THRESHOLD&&!expanded&&!search;

  function handleAssign(){
    const targets=classId?[classId]:selClasses;
    if(!targets.length)return;
    const dueLabel=due?new Date(due+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric"}):"No due date";
    if(onAssigned)onAssigned(targets,{course:rc.title,courseId:rc.id,module:label||"Full Course",due:dueLabel,completed:0,total:0});
    setDone(true);
    const names=targets.length===classes.length?"all classes":targets.length===1?(classes.find(function(c){return c.id===targets[0];})||{}).name:(targets.length+" classes");
    setTimeout(function(){toast(rc.title+" assigned to "+names);onClose();},900);
  }

  return(
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,25,50,0.45)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(2px)"}}>
      <div onClick={function(e){e.stopPropagation();}} style={{background:"#fff",borderRadius:12,width:420,maxHeight:"82vh",display:"flex",flexDirection:"column",boxShadow:"0 24px 64px rgba(0,25,50,0.25)",fontFamily:FONT,overflow:"hidden"}}>

        {/* Header — sticky */}
        <div style={{padding:"20px 24px 16px",borderBottom:"1px solid #E2E9ED",display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12,flexShrink:0}}>
          <div><div style={{fontSize:15,fontWeight:500,color:T.midnight,marginBottom:3}}>Assign Content</div><div style={{fontSize:12,color:T.muted}}>{label||(rc&&rc.title)||"Select a course"}</div></div>
          <button onClick={onClose} style={{background:"transparent",border:"1px solid #E2E9ED",borderRadius:5,width:28,height:28,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}><Icon name="closeX" size={11} color={T.faint}/></button>
        </div>

        {/* Scrollable body */}
        <div style={{flex:1,overflowY:"auto",padding:"16px 24px",display:"flex",flexDirection:"column",gap:14}}>
          {!course&&<div><Lbl sx={{marginBottom:6}}>Course</Lbl><select value={selCourse} onChange={function(e){setSelCourse(e.target.value);}} style={{width:"100%",background:"#fff",border:"1.5px solid "+T.midnight,borderRadius:6,color:T.midnight,padding:"9px 12px",fontSize:13,fontFamily:FONT,outline:"none"}}>{COURSES.map(function(c){return <option key={c.id} value={c.id}>{c.title}</option>;})}</select></div>}
          {rc&&(
            <div style={{padding:"10px 14px",background:T.greyPale,borderRadius:8,display:"flex",alignItems:"center",gap:10}}>
              <div style={{width:32,height:32,borderRadius:7,background:rc.color+"14",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name={rc.icon} size={16} color={rc.color}/></div>
              <div style={{flex:1}}><div style={{fontSize:12.5,fontWeight:500,color:T.midnight}}>{rc.title}</div><div style={{fontSize:11,color:T.faint,marginTop:1}}>{rc.duration} · {rc.lessons} lessons</div></div>
            </div>
          )}

          {!classId&&(
            <div>
              {/* Header row with count + expand toggle */}
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                <Lbl>Assign to Classes</Lbl>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:11,color:selClasses.length>0?T.blue:T.faint,fontFamily:FONT,fontWeight:500}}>{selClasses.length} of {classes.length} selected</span>
                  {shouldCollapse&&(
                    <button onClick={function(){setExpanded(true);}} style={{fontSize:11,color:T.blue,background:"none",border:"none",cursor:"pointer",fontFamily:FONT,padding:0,textDecoration:"underline",textUnderlineOffset:2}}>Edit</button>
                  )}
                </div>
              </div>

              {/* Collapsed summary chips */}
              {shouldCollapse?(
                <div style={{padding:"10px 12px",background:T.greyPale,borderRadius:8,border:"1px solid #E2E9ED"}}>
                  <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                    {selClasses.length===classes.length?(
                      <span style={{display:"inline-flex",alignItems:"center",gap:4,background:T.midnight,color:"#fff",borderRadius:4,padding:"3px 10px",fontSize:11.5,fontWeight:500}}>All {classes.length} classes</span>
                    ):(
                      selClasses.slice(0,6).map(function(id){
                        const cls=classes.find(function(c){return c.id===id;});
                        if(!cls)return null;
                        return(
                          <span key={id} style={{display:"inline-flex",alignItems:"center",gap:5,background:"#fff",border:"1px solid #E2E9ED",borderRadius:4,padding:"3px 10px",fontSize:11.5,color:T.midnight}}>
                            {cls.name.length>22?cls.name.slice(0,22)+"…":cls.name}
                            <button onClick={function(){setSelClasses(function(p){return p.filter(function(x){return x!==id;});});setExpanded(true);}} style={{background:"none",border:"none",cursor:"pointer",padding:0,display:"flex",alignItems:"center",color:T.faint,lineHeight:1}} onMouseEnter={function(e){e.currentTarget.style.color=T.error;}} onMouseLeave={function(e){e.currentTarget.style.color=T.faint;}}>
                              <Icon name="closeX" size={9} color="currentColor"/>
                            </button>
                          </span>
                        );
                      })
                    )}
                    {selClasses.length>6&&selClasses.length<classes.length&&(
                      <span style={{display:"inline-flex",alignItems:"center",background:T.greyMid,borderRadius:4,padding:"3px 10px",fontSize:11.5,color:T.muted}}>+{selClasses.length-6} more</span>
                    )}
                  </div>
                </div>
              ):(
                <>
                  {/* Search box — shown when expanded or >5 classes */}
                  {classes.length>5&&(
                    <div style={{position:"relative",display:"flex",alignItems:"center",marginBottom:8}}>
                      <Icon name="search" size={13} color={T.faint} style={{position:"absolute",left:10}}/>
                      <input value={search} onChange={function(e){setSearch(e.target.value);}} placeholder="Search classes…" style={{width:"100%",padding:"7px 12px 7px 30px",background:"#fff",border:"1.5px solid #E2E9ED",borderRadius:6,fontSize:12,color:T.midnight,fontFamily:FONT,outline:"none",boxSizing:"border-box"}}/>
                      {search&&<button onClick={function(){setSearch("");}} style={{position:"absolute",right:10,background:"none",border:"none",cursor:"pointer",color:T.faint,display:"flex",alignItems:"center"}}><Icon name="closeX" size={11} color={T.faint}/></button>}
                    </div>
                  )}

                  {/* Select all — only when not searching */}
                  {!search&&(
                    <div onClick={function(){setSelClasses(allChecked?[]:classes.map(function(c){return c.id;}));}} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",borderRadius:7,border:"1.5px solid "+(allChecked?T.midnight:"#E2E9ED"),background:T.greyPale,cursor:"pointer",marginBottom:6}}>
                      <div style={{width:16,height:16,borderRadius:4,border:"2px solid "+((allChecked||someChecked)?T.midnight:"#E2E9ED"),background:(allChecked||someChecked)?T.midnight:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{allChecked&&<Icon name="checkmark" size={9} color="#fff"/>}{someChecked&&<div style={{width:8,height:2,background:"#fff",borderRadius:1}}/>}</div>
                      <span style={{fontSize:12.5,color:T.midnight,fontWeight:500,fontFamily:FONT}}>All Classes</span>
                      <span style={{marginLeft:"auto",fontSize:10.5,color:T.faint,fontFamily:FONT}}>{classes.length} classes</span>
                    </div>
                  )}

                  {/* Class list */}
                  <div style={{display:"flex",flexDirection:"column",gap:5}}>
                    {filtered.length===0?(
                      <div style={{padding:"16px",textAlign:"center",fontSize:12,color:T.faint,fontFamily:FONT}}>No classes match "{search}"</div>
                    ):filtered.map(function(cls){
                      const checked=selClasses.includes(cls.id);
                      return(
                        <div key={cls.id} onClick={function(){setSelClasses(function(p){return p.includes(cls.id)?p.filter(function(x){return x!==cls.id;}):[...p,cls.id];});}} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",borderRadius:7,border:"1.5px solid "+(checked?T.midnight:"#E2E9ED"),background:checked?"rgba(0,37,74,0.03)":"transparent",cursor:"pointer"}}>
                          <div style={{width:16,height:16,borderRadius:4,border:"2px solid "+(checked?T.midnight:"#E2E9ED"),background:checked?T.midnight:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{checked&&<Icon name="checkmark" size={9} color="#fff"/>}</div>
                          <div style={{flex:1,minWidth:0}}>
                            <div style={{fontSize:12.5,color:T.midnight,fontWeight:checked?500:400,fontFamily:FONT,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{cls.name}</div>
                            <div style={{fontSize:11,color:T.faint,fontFamily:FONT}}>{cls.grade} · {cls.students} students</div>
                          </div>
                          {checked&&<Icon name="checkmark" size={12} color={T.kiwi}/>}
                        </div>
                      );
                    })}
                  </div>

                  {/* Collapse button — shown when enough selected and not searching */}
                  {selClasses.length>=COLLAPSE_THRESHOLD&&!search&&(
                    <button onClick={function(){setExpanded(false);}} style={{width:"100%",marginTop:6,padding:"7px",borderRadius:6,background:"transparent",border:"1px solid #E2E9ED",fontSize:11.5,color:T.muted,cursor:"pointer",fontFamily:FONT,display:"flex",alignItems:"center",justifyContent:"center",gap:5}} onMouseEnter={function(e){e.currentTarget.style.background=T.greyPale;}} onMouseLeave={function(e){e.currentTarget.style.background="transparent";}}>
                      <Icon name="chevronLeft" size={11} color={T.faint}/> Collapse list
                    </button>
                  )}
                </>
              )}
            </div>
          )}

          {classId&&<div><Lbl sx={{marginBottom:6}}>Assigning to</Lbl><div style={{padding:"10px 12px",background:T.greyPale,borderRadius:6,display:"flex",alignItems:"center",gap:8}}><Icon name="person2" size={13} color={T.faint}/><span style={{fontSize:12.5,color:T.midnight,fontFamily:FONT}}>{(classes.find(function(c){return c.id===classId;})||{}).name}</span></div></div>}
          <div><Lbl sx={{marginBottom:6}}>Due Date (optional)</Lbl><input type="date" value={due} onChange={function(e){setDue(e.target.value);}} style={{width:"100%",background:"#fff",border:"1.5px solid #E2E9ED",borderRadius:6,color:T.midnight,padding:"9px 12px",fontSize:13,fontFamily:FONT,outline:"none",boxSizing:"border-box"}}/></div>
        </div>

        {/* Footer — sticky */}
        <div style={{padding:"14px 24px 20px",borderTop:"1px solid #E2E9ED",display:"flex",flexDirection:"column",gap:8,flexShrink:0}}>
          {done?<div style={{background:T.kiwiPale,borderRadius:7,padding:"12px 16px",display:"flex",alignItems:"center",gap:8,justifyContent:"center"}}><Icon name="circleCheck" size={16} color={T.kiwi}/><span style={{fontSize:13,color:T.kiwi,fontWeight:500}}>Assigned!</span></div>:<><button onClick={handleAssign} disabled={!classId&&selClasses.length===0} style={{width:"100%",padding:"11px",borderRadius:6,background:(!classId&&selClasses.length===0)?"rgba(0,37,74,0.1)":T.midnight,color:(!classId&&selClasses.length===0)?T.faint:"#fff",border:"none",fontSize:13,fontWeight:500,cursor:(!classId&&selClasses.length===0)?"not-allowed":"pointer",fontFamily:FONT}}>Assign{selClasses.length>0&&!classId?" to "+selClasses.length+" class"+(selClasses.length>1?"es":""):""}</button><button onClick={onClose} style={{width:"100%",padding:"9px",borderRadius:6,background:"transparent",color:T.muted,border:"1px solid #E2E9ED",fontSize:12,cursor:"pointer",fontFamily:FONT}}>Cancel</button></>}
          <div style={{display:"flex",alignItems:"center",gap:6,justifyContent:"center",marginTop:2}}><Icon name="circleCheck" size={11} color={T.kiwi}/><span style={{fontSize:10.5,color:T.faint}}>100% free · Standards-aligned · LMS compatible</span></div>
        </div>
      </div>
    </div>
  );
}

function PreviewModal(props){
  const contentType=props.contentType, moduleName=props.moduleName, courseTitle=props.courseTitle, courseColor=props.courseColor, onClose=props.onClose, onAssign=props.onAssign;
  const [playing,setPlaying]=useState(false);
  const [slide,setSlide]=useState(0);
  const SLIDES=[{title:"Introduction",body:"Welcome to this module. In this lesson we will cover the foundational concepts you need to get started."},{title:"Key Concepts",body:"Understanding the core principles helps students make real-world financial decisions with confidence."},{title:"Worked Example",body:"Let us walk through a real scenario step by step, applying what we have learned so far."},{title:"Check for Understanding",body:"Before we move on, let us review the main takeaways from this section."},{title:"Summary & Next Steps",body:"Great work! Here is a recap of what was covered and what is coming up in the next module."}];
  const QUIZ=[{q:"What is the primary purpose of a budget?",opts:["To restrict spending","To track and plan income and expenses","To apply for a loan","To calculate taxes"],ans:1},{q:"Which is a fixed expense?",opts:["Groceries","Monthly rent","Entertainment","Clothing"],ans:1}];
  const DOCS=[{heading:"Learning Objectives",body:"By the end of this activity, students will be able to identify income sources, categorize expenses, and create a balanced monthly budget."},{heading:"Instructions",body:"Step 1: Review the sample pay stub.\nStep 2: List all monthly expenses.\nStep 3: Calculate your remaining balance."},{heading:"Student Activity Table",table:true}];
  return(
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,25,50,0.5)",zIndex:1001,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(2px)"}}>
      <div onClick={function(e){e.stopPropagation();}} style={{background:"#fff",borderRadius:12,width:contentType==="Slide Deck"?680:520,maxHeight:"88vh",display:"flex",flexDirection:"column",boxShadow:"0 24px 64px rgba(0,25,50,0.25)",overflow:"hidden",fontFamily:FONT}}>
        <div style={{padding:"16px 20px",borderBottom:"1px solid #E2E9ED",display:"flex",alignItems:"center",gap:12,flexShrink:0}}>
          <div style={{width:32,height:32,borderRadius:7,background:courseColor+"14",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>{contentType==="Video"?"▶":contentType==="Slide Deck"?"◻":contentType==="Quiz"?"◉":"✎"}</div>
          <div style={{flex:1}}><div style={{fontSize:13,fontWeight:500,color:T.midnight}}>{moduleName}</div><div style={{fontSize:11,color:T.faint,marginTop:1}}>{courseTitle} · {contentType}</div></div>
          <button onClick={onAssign} style={{padding:"6px 14px",background:T.midnight,color:"#fff",border:"none",borderRadius:5,fontSize:11.5,cursor:"pointer",fontFamily:FONT}}>Assign</button>
          <button onClick={onClose} style={{background:"transparent",border:"1px solid #E2E9ED",borderRadius:5,width:28,height:28,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><Icon name="closeX" size={11} color={T.faint}/></button>
        </div>
        {contentType==="Video"&&(
          <div style={{flex:1,overflowY:"auto"}}>
            <div style={{background:"#000",aspectRatio:"16/9",position:"relative",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}} onClick={function(){setPlaying(function(p){return !p;});}}>
              <div style={{position:"absolute",inset:0,background:"linear-gradient(135deg,"+courseColor+"44,#000 80%)"}}/>
              <div style={{position:"absolute",bottom:0,left:0,right:0,height:3,background:"rgba(255,255,255,0.15)"}}><div style={{width:"32%",height:"100%",background:courseColor}}/></div>
              <div style={{position:"relative",width:56,height:56,borderRadius:"50%",background:"rgba(255,255,255,0.15)",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{fontSize:20,color:"#fff",marginLeft:playing?0:3}}>{playing?"⏸":"▶"}</span></div>
            </div>
            <div style={{padding:"18px 20px"}}><div style={{fontSize:14,fontWeight:500,color:T.midnight,marginBottom:6}}>Introduction to {moduleName}</div><div style={{fontSize:12,color:T.muted,lineHeight:1.7}}>This video introduces students to the key concepts in this module.</div></div>
          </div>
        )}
        {contentType==="Slide Deck"&&(
          <div style={{flex:1,display:"flex",overflow:"hidden"}}>
            <div style={{width:130,flexShrink:0,borderRight:"1px solid #E2E9ED",overflowY:"auto",padding:"10px 8px",display:"flex",flexDirection:"column",gap:6,background:T.greyPale}}>
              {SLIDES.map(function(s,i){
                return(
                  <div key={i} onClick={function(){setSlide(i);}} style={{borderRadius:5,border:"2px solid "+(slide===i?courseColor:"#E2E9ED"),overflow:"hidden",cursor:"pointer"}}>
                    <div style={{background:"linear-gradient(135deg,"+courseColor+"22,"+courseColor+"08)",aspectRatio:"16/9",display:"flex",alignItems:"center",justifyContent:"center",padding:"6px"}}><div style={{fontSize:7.5,color:courseColor,fontWeight:600,textAlign:"center"}}>{s.title}</div></div>
                    <div style={{background:"#fff",padding:"3px 5px",fontSize:8.5,color:T.faint,textAlign:"center"}}>{i+1}</div>
                  </div>
                );
              })}
            </div>
            <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
              <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:"24px",background:"linear-gradient(135deg,"+courseColor+"08,#fff)"}}>
                <div style={{width:"100%",maxWidth:440,background:"#fff",borderRadius:10,padding:"32px 36px",boxShadow:"0 4px 24px rgba(0,37,74,0.08)",border:"1px solid #E2E9ED"}}>
                  <div style={{width:32,height:3,background:courseColor,borderRadius:100,marginBottom:16}}/>
                  <div style={{fontSize:18,fontWeight:400,color:T.midnight,marginBottom:14}}>{SLIDES[slide].title}</div>
                  <div style={{fontSize:12.5,color:T.muted,lineHeight:1.75}}>{SLIDES[slide].body}</div>
                </div>
              </div>
              <div style={{padding:"10px 20px",borderTop:"1px solid #E2E9ED",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
                <button onClick={function(){setSlide(function(p){return Math.max(0,p-1);});}} disabled={slide===0} style={{display:"flex",alignItems:"center",gap:5,background:"transparent",border:"1px solid #E2E9ED",borderRadius:5,padding:"5px 12px",fontSize:11.5,color:T.midnight,cursor:"pointer",fontFamily:FONT,opacity:slide===0?0.4:1}}><Icon name="chevronLeft" size={11} color={T.muted}/> Prev</button>
                <span style={{fontSize:11,color:T.faint}}>{slide+1} / {SLIDES.length}</span>
                <button onClick={function(){setSlide(function(p){return Math.min(SLIDES.length-1,p+1);});}} disabled={slide===SLIDES.length-1} style={{display:"flex",alignItems:"center",gap:5,background:"transparent",border:"1px solid #E2E9ED",borderRadius:5,padding:"5px 12px",fontSize:11.5,color:T.midnight,cursor:"pointer",fontFamily:FONT,opacity:slide===SLIDES.length-1?0.4:1}}>Next <Icon name="chevronRight" size={11} color={T.muted}/></button>
              </div>
            </div>
          </div>
        )}
        {(contentType==="Worksheet"||contentType==="Teacher Guide")&&(
          <div style={{flex:1,overflowY:"auto",padding:"24px"}}>
            <div style={{marginBottom:20,paddingBottom:16,borderBottom:"2px solid "+courseColor}}>
              <div style={{fontSize:10,color:courseColor,letterSpacing:"1.6px",textTransform:"uppercase",fontWeight:500,marginBottom:6}}>{contentType} · {courseTitle}</div>
              <div style={{fontSize:18,fontWeight:400,color:T.midnight}}>{moduleName}</div>
            </div>
            {DOCS.map(function(s,i){
              return(
                <div key={i} style={{marginBottom:20}}>
                  <div style={{fontSize:11,fontWeight:600,color:courseColor,letterSpacing:"1px",textTransform:"uppercase",marginBottom:8}}>{s.heading}</div>
                  {s.table?<div style={{border:"1px solid #E2E9ED",borderRadius:6,overflow:"hidden"}}><div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",background:T.midnight}}>{["Category","Amount","Notes"].map(function(h){return <div key={h} style={{padding:"8px 12px",fontSize:11,color:"#fff"}}>{h}</div>;})}</div>{["Housing","Food","Transport"].map(function(r,ri){return <div key={ri} style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",borderTop:"1px solid #E2E9ED",background:ri%2===0?"#fff":T.greyPale}}><div style={{padding:"8px 12px",fontSize:12,color:T.midnight}}>{r}</div><div style={{padding:"8px 12px",borderLeft:"1px solid #E2E9ED",fontSize:12,color:T.faint}}>$_______</div><div style={{padding:"8px 12px",borderLeft:"1px solid #E2E9ED",fontSize:12,color:T.faint}}>__________</div></div>;})}  </div>:<div style={{fontSize:12.5,color:T.muted,lineHeight:1.75,whiteSpace:"pre-line"}}>{s.body}</div>}
                </div>
              );
            })}
          </div>
        )}
        {contentType==="Quiz"&&(
          <div style={{flex:1,overflowY:"auto",padding:"20px"}}>
            {QUIZ.map(function(q,qi){
              return(
                <div key={qi} style={{background:"#fff",border:"1px solid #E2E9ED",borderRadius:8,padding:"16px 18px",marginBottom:10}}>
                  <div style={{fontSize:13.5,color:T.midnight,fontWeight:500,marginBottom:14}}>{q.q}</div>
                  {q.opts.map(function(opt,oi){
                    return(
                      <div key={oi} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",borderRadius:6,border:"1.5px solid "+(oi===q.ans?courseColor:"#E2E9ED"),background:oi===q.ans?(courseColor+"08"):"transparent",marginBottom:6}}>
                        <div style={{width:16,height:16,borderRadius:"50%",border:"2px solid "+(oi===q.ans?courseColor:"#E2E9ED"),flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>{oi===q.ans&&<div style={{width:8,height:8,borderRadius:"50%",background:courseColor}}/>}</div>
                        <span style={{fontSize:12.5,color:oi===q.ans?T.midnight:T.muted}}>{opt}</span>
                        {oi===q.ans&&<span style={{marginLeft:"auto",fontSize:10,color:courseColor,fontWeight:600}}>Correct</span>}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

const MD_AVG={title:"Class Avg Completion",what:"The percentage of assigned lessons that have been marked complete by at least one student, averaged across all active classes.",why:"Completion rate is one of the most reliable signals of whether your curriculum is landing. A healthy rate is typically 70% or above by mid-semester.",factors:["Students who open but do not finish a lesson are not counted as complete.","Classes with more recent assignments will naturally show lower rates early on.","A single class with very low completion can pull the average down significantly."]};
const MD_ONTRACK={title:"Students On Track",what:"A student is counted as On Track if they have completed 60% or more of their assigned lessons and have logged in within the last 7 days.",why:"This gives you a quick read on class health without needing to review every student individually.",factors:["On Track: 60%+ completion, active in last 7 days.","Needs Support: below 60% completion OR inactive 7-14 days.","At Risk: below 40% completion OR inactive more than 14 days."]};
const MD_INTERV={title:"Need Intervention",what:"Students flagged here have fallen below the At Risk threshold — either below 40% lesson completion or inactive for more than 14 days.",why:"Early intervention has an outsized impact on student outcomes.",factors:["Flagging is automatic and updates daily.","A student can appear here even with decent mastery scores if they have gone inactive.","Assigning an intervention sends the student a re-engagement prompt."]};
const MD_TOP={title:"Top Performers",what:"Students are ranked by their overall mastery score — a weighted average of quiz results, lesson completions, and simulation outcomes.",why:"Identifying top performers helps find candidates for peer mentoring or extension activities.",factors:["Mastery score weights quiz performance at 60% and completion at 40%.","Students with fewer than 3 completed lessons are excluded.","Scores update in real time as students complete activities."]};
const MD_CLS={title:"Completion by Class",what:"The percentage of all assigned lessons completed by students in each class.",why:"Comparing completion across classes helps you spot where a curriculum might not be a good fit for a particular group.",factors:["A newly created class will show 0% until students begin completing lessons.","If you remove an assignment, it is excluded from the calculation retroactively."]};
const MD_ASGN={title:"Assignment Status",what:"For each assignment, this shows the number of students who have submitted or completed it out of the total enrolled.",why:"Assignment-level completion is more actionable than class-level averages.",factors:["Students who start but do not finish are not counted as complete.","Due dates are for your reference only — students can still complete after the due date."]};
const METRIC_DRAWERS={avgCompletion:MD_AVG,onTrack:MD_ONTRACK,intervention:MD_INTERV,topPerformers:MD_TOP,completionByClass:MD_CLS,assignmentStatus:MD_ASGN};

function MetricDrawer(props){
  const metric=props.metric, onClose=props.onClose;
  const data=METRIC_DRAWERS[metric];
  if(!data)return null;
  return(
    <div style={{position:"fixed",inset:0,zIndex:500,display:"flex",justifyContent:"flex-end"}}>
      <div onClick={onClose} style={{position:"absolute",inset:0,background:"rgba(0,25,50,0.2)"}}/>
      <div style={{position:"relative",width:380,background:"#fff",borderLeft:"1px solid #E2E9ED",display:"flex",flexDirection:"column",boxShadow:"-8px 0 32px rgba(0,37,74,0.12)",animation:"slideInPanel .2s ease",zIndex:1}}>
        <div style={{padding:"20px 24px",borderBottom:"1px solid #E2E9ED",display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12,flexShrink:0}}>
          <div><div style={{fontSize:10,color:T.faint,letterSpacing:"1.4px",textTransform:"uppercase",fontFamily:FONT,marginBottom:6}}>About this metric</div><div style={{fontSize:16,fontWeight:500,color:T.midnight,fontFamily:FONT}}>{data.title}</div></div>
          <button onClick={onClose} style={{background:"transparent",border:"1px solid #E2E9ED",borderRadius:5,width:28,height:28,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0,marginTop:2}}><Icon name="closeX" size={11} color={T.faint}/></button>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"24px"}}>
          <div style={{marginBottom:24}}><div style={{fontSize:11,fontWeight:600,color:T.midnight,letterSpacing:"1px",textTransform:"uppercase",fontFamily:FONT,marginBottom:8}}>What it measures</div><p style={{fontSize:13,color:T.muted,lineHeight:1.75,fontFamily:FONT}}>{data.what}</p></div>
          <div style={{marginBottom:24}}><div style={{fontSize:11,fontWeight:600,color:T.midnight,letterSpacing:"1px",textTransform:"uppercase",fontFamily:FONT,marginBottom:8}}>Why it matters</div><p style={{fontSize:13,color:T.muted,lineHeight:1.75,fontFamily:FONT}}>{data.why}</p></div>
          <div><div style={{fontSize:11,fontWeight:600,color:T.midnight,letterSpacing:"1px",textTransform:"uppercase",fontFamily:FONT,marginBottom:10}}>How it is calculated</div>
            {data.factors.map(function(f,i){
              return(
                <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",padding:"10px 12px",background:T.greyPale,borderRadius:7,border:"1px solid #E2E9ED",marginBottom:8}}>
                  <div style={{width:5,height:5,borderRadius:"50%",background:T.qboTeal,flexShrink:0,marginTop:5}}/>
                  <span style={{fontSize:12.5,color:T.muted,lineHeight:1.65,fontFamily:FONT}}>{f}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function ExpandDrawer(props){
  const title=props.title, subtitle=props.subtitle, onClose=props.onClose, children=props.children;
  return(
    <div style={{position:"fixed",inset:0,zIndex:500,display:"flex",justifyContent:"flex-end"}}>
      <div onClick={onClose} style={{position:"absolute",inset:0,background:"rgba(0,25,50,0.2)"}}/>
      <div style={{position:"relative",width:420,background:"#fff",borderLeft:"1px solid #E2E9ED",display:"flex",flexDirection:"column",boxShadow:"-8px 0 32px rgba(0,37,74,0.12)",animation:"slideInPanel .2s ease",zIndex:1}}>
        <div style={{padding:"20px 24px",borderBottom:"1px solid #E2E9ED",display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12,flexShrink:0}}>
          <div>
            <div style={{fontSize:16,fontWeight:500,color:T.midnight,fontFamily:FONT}}>{title}</div>
            {subtitle&&<div style={{fontSize:12,color:T.muted,fontFamily:FONT,marginTop:3}}>{subtitle}</div>}
          </div>
          <button onClick={onClose} style={{background:"transparent",border:"1px solid #E2E9ED",borderRadius:5,width:28,height:28,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}><Icon name="closeX" size={11} color={T.faint}/></button>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"20px 24px"}}>
          {children}
        </div>
      </div>
    </div>
  );
}
  const metricKey=props.metricKey, onOpen=props.onOpen;
  return(
    <button onClick={function(){onOpen(metricKey);}} style={{background:"none",border:"none",padding:0,cursor:"pointer",fontFamily:FONT,fontSize:11.5,color:T.blue,textDecoration:"underline",textUnderlineOffset:2,fontWeight:400}}
      onMouseEnter={function(e){e.currentTarget.style.color=T.midnight;}} onMouseLeave={function(e){e.currentTarget.style.color=T.blue;}}>
      How this is calculated
    </button>
  );
}

const NAV=[{id:"home",iconName:"home",navLabel:"Home"},{id:"catalog",iconName:"book",navLabel:"Courses"},{id:"saved",iconName:"star",navLabel:"My Library"},{id:"classes",iconName:"person2",navLabel:"My Classes"},{id:"assist",iconName:"aiSparkles",navLabel:"AI Assistant"},{id:"progress",iconName:"progressBars",navLabel:"Student Progress"},{id:"settings",iconName:"settings",navLabel:"Settings"}];
const NAV_IC={home:{bg:T.midnight,ic:T.kiwiBright},catalog:{bg:"#1B4F72",ic:T.agave},saved:{bg:"#7B5EA7",ic:"#E9D5FF"},classes:{bg:"#0D5C3A",ic:T.kiwiBright},assist:{bg:"#0D3349",ic:T.agave},progress:{bg:"#2D4A22",ic:T.kiwiBright},settings:{bg:"#3A3A3A",ic:"#C3CED5"}};

function Sidebar(props){
  const active=props.active, setActive=props.setActive, col=props.col, setCol=props.setCol;
  return(
    <aside style={{width:col?60:228,flexShrink:0,background:"#fff",display:"flex",flexDirection:"column",transition:"width .22s",overflow:"hidden",height:"100%",borderRight:"1px solid #E2E9ED",borderRadius:"20px 0 0 0"}}>
      <nav style={{flex:1,padding:"8px",paddingTop:16,display:"flex",flexDirection:"column",gap:1,overflowY:"auto"}}>
        {NAV.map(function(n){
          const on=n.id===active;
          const ic=NAV_IC[n.id]||{bg:T.midnight,ic:"#fff"};
          return(
            <button key={n.id} onClick={function(){setActive(n.id);}}
              style={{display:"flex",alignItems:"center",gap:10,padding:"8px 10px",borderRadius:7,border:"none",background:on?"rgba(57,58,61,0.06)":"transparent",color:on?T.midnight:"#3C4348",fontSize:13,cursor:"pointer",width:"100%",textAlign:"left",fontFamily:FONT,justifyContent:col?"center":"flex-start",fontWeight:on?500:400}}
              onMouseEnter={function(e){if(!on)e.currentTarget.style.background="rgba(57,58,61,0.04)";}}
              onMouseLeave={function(e){if(!on)e.currentTarget.style.background="transparent";}}>
              <div style={{width:30,height:30,borderRadius:"50%",background:ic.bg,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,boxShadow:on?("0 2px 8px "+ic.bg+"55"):"none"}}>
                <Icon name={n.iconName} size={15} color={ic.ic}/>
              </div>
              {!col&&<span style={{flex:1}}>{n.navLabel}</span>}
            </button>
          );
        })}
      </nav>
      <div style={{padding:"10px 8px",borderTop:"1px solid #E2E9ED",flexShrink:0}}>
        <button onClick={function(){setCol(function(c){return !c;});}} style={{width:"100%",padding:"7px",borderRadius:6,background:"rgba(57,58,61,0.04)",color:T.faint,fontSize:10,border:"none",cursor:"pointer",fontFamily:FONT,display:"flex",alignItems:"center",justifyContent:"center",gap:5}}>
          <Icon name={col?"chevronRight":"chevronLeft"} size={11} color={T.faint}/>{!col&&"Collapse"}
        </button>
      </div>
    </aside>
  );
}

function TopBar(props){
  const setScreen=props.setScreen;
  return(
    <header style={{height:58,background:NAV_BG,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 20px",flexShrink:0,gap:12}}>
      <div style={{display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
        <div style={{width:32,height:32,borderRadius:8,background:"linear-gradient(135deg,#236CFF,#00D5B0)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,color:"#fff",fontWeight:700,fontFamily:FONT,flexShrink:0}}>i</div>
        <div style={{display:"flex",flexDirection:"column",lineHeight:1.3}}>
          <span style={{fontSize:13,fontWeight:500,color:"#fff",fontFamily:FONT}}>Intuit for Education</span>
          <span style={{fontSize:9,color:"rgba(255,255,255,0.55)",fontFamily:FONT,letterSpacing:"1.8px",textTransform:"uppercase"}}>Educator Portal</span>
        </div>
      </div>
      <div style={{flex:1,maxWidth:480,margin:"0 16px"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:100,padding:"7px 16px"}}>
          <Icon name="search" size={15} color="rgba(255,255,255,0.5)"/>
          <input placeholder="Search, jump to, or ask a question" style={{flex:1,background:"transparent",border:"none",color:"rgba(255,255,255,0.6)",fontSize:13,fontFamily:FONT,outline:"none"}}/>
        </div>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:6,flexShrink:0}}>
        <button onClick={function(){setScreen("assist");}} style={{display:"flex",alignItems:"center",gap:7,padding:"6px 14px",borderRadius:100,background:"rgba(255,255,255,0.12)",border:"1px solid rgba(255,255,255,0.2)",cursor:"pointer",color:"#fff",fontSize:12,fontFamily:FONT}}>
          <Icon name="aiSparkles" size={14} color={T.kiwiBright}/> Ask AI Assistant
        </button>
        <div style={{width:30,height:30,borderRadius:"50%",background:"linear-gradient(135deg,#236CFF,#00D5B0)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,color:"#fff",fontWeight:600,cursor:"pointer",fontFamily:FONT}}>MR</div>
      </div>
    </header>
  );
}

function ShareModal(props){
  const col=props.col, onClose=props.onClose;
  return(
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,25,50,0.45)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(2px)"}}>
      <div onClick={function(e){e.stopPropagation();}} style={{background:"#fff",borderRadius:12,width:440,boxShadow:"0 24px 64px rgba(0,25,50,0.25)",fontFamily:FONT,overflow:"hidden"}}>
        <div style={{padding:"20px 24px 16px",borderBottom:"1px solid #E2E9ED",display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div><div style={{fontSize:15,fontWeight:500,color:T.midnight,marginBottom:3}}>Share Collection</div><div style={{fontSize:12,color:T.muted}}>{col.name}</div></div>
          <button onClick={onClose} style={{background:"transparent",border:"1px solid #E2E9ED",borderRadius:5,width:28,height:28,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><Icon name="closeX" size={11} color={T.faint}/></button>
        </div>
        <div style={{padding:"20px 24px"}}>
          <Lbl sx={{marginBottom:8}}>Share via link</Lbl>
          <div style={{display:"flex",gap:8,marginBottom:20}}>
            <div style={{flex:1,padding:"9px 12px",background:T.greyPale,borderRadius:6,border:"1px solid #E2E9ED",fontSize:12,color:T.muted,fontFamily:"monospace",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>https://edu.intuit.com/shared/{col.id}</div>
            <button onClick={function(){toast("Link copied");}} style={{padding:"9px 16px",borderRadius:6,background:T.midnight,color:"#fff",border:"none",fontSize:12,cursor:"pointer",fontFamily:FONT,fontWeight:500,flexShrink:0}}>Copy</button>
          </div>
          <Lbl sx={{marginBottom:8}}>Share with educator</Lbl>
          <div style={{display:"flex",gap:8}}>
            <input placeholder="colleague@school.edu" style={{flex:1,padding:"9px 12px",background:"#fff",border:"1.5px solid #E2E9ED",borderRadius:6,fontSize:13,color:T.midnight,fontFamily:FONT,outline:"none"}}/>
            <button onClick={function(){toast("Invitation sent");}} style={{padding:"9px 16px",borderRadius:6,background:T.midnight,color:"#fff",border:"none",fontSize:12,cursor:"pointer",fontFamily:FONT,fontWeight:500,flexShrink:0}}>Invite</button>
          </div>
          <div style={{marginTop:14,padding:"10px 12px",background:T.qboPurple+"08",border:"1px solid "+T.qboPurple+"22",borderRadius:7,fontSize:11.5,color:T.muted,lineHeight:1.6}}>Recipients can view and copy this collection. They cannot edit your original.</div>
        </div>
      </div>
    </div>
  );
}

function SavedCard(props){
  const course=props.course, collections=props.collections, onToggleSave=props.onToggleSave, onAssign=props.onAssign, onAddToCollection=props.onAddToCollection, onRemoveFromCollection=props.onRemoveFromCollection, onView=props.onView;
  const [hov,setHov]=useState(false);
  const [menuOpen,setMenuOpen]=useState(false);
  const typeColors={Course:T.midnight,Simulation:T.mint,Game:T.kiwi,Video:T.blue,Activity:T.warning};
  const typeColor=typeColors[course.type]||T.muted;
  return(
    <div style={{background:"#fff",borderRadius:10,border:"1px solid #E2E9ED",overflow:"hidden",boxShadow:hov?"0 6px 24px rgba(0,37,74,0.09)":"none",transition:"box-shadow .2s,transform .2s",transform:hov?"translateY(-2px)":"none"}} onMouseEnter={function(){setHov(true);}} onMouseLeave={function(){setHov(false);}}>
      <div style={{position:"relative",width:"100%",paddingTop:"46%",overflow:"hidden",cursor:"pointer"}} onClick={onView}>
        <CourseThumbnail course={course}/>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,0.5) 0%,transparent 55%)"}}/>
        <div style={{position:"absolute",top:8,left:8,background:typeColor,color:"#fff",fontSize:9.5,fontFamily:FONT,padding:"2px 8px",borderRadius:4,fontWeight:600,letterSpacing:".4px",textTransform:"uppercase"}}>{course.type}</div>
        <button onClick={function(e){e.stopPropagation();onToggleSave(course.id);}} style={{position:"absolute",top:8,right:8,width:28,height:28,borderRadius:6,background:"rgba(0,0,0,0.4)",border:"none",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}} title="Remove from saved">
          <Icon name="star" size={13} color="#FFD700"/>
        </button>
      </div>
      <div style={{padding:"12px 14px"}}>
        <div style={{fontSize:13,fontWeight:500,color:T.midnight,fontFamily:FONT,marginBottom:4,cursor:"pointer"}} onClick={onView}>{course.title}</div>
        <div style={{fontSize:11,color:T.muted,fontFamily:FONT,marginBottom:12}}>{course.duration} · {course.level}</div>
        <div style={{display:"flex",gap:6}}>
          <button onClick={onAssign} style={{flex:1,padding:"7px",borderRadius:5,background:T.midnight,color:"#fff",border:"none",fontSize:11.5,cursor:"pointer",fontFamily:FONT,fontWeight:500}}>Quick Assign</button>
          <div style={{position:"relative"}}>
            <button onClick={function(){setMenuOpen(function(o){return !o;});}} style={{width:30,height:30,borderRadius:5,background:"transparent",border:"1px solid #E2E9ED",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,color:T.muted}} onMouseEnter={function(e){e.currentTarget.style.background=T.greyPale;}} onMouseLeave={function(e){e.currentTarget.style.background="transparent";}}>···</button>
            {menuOpen&&(
              <>
                <div onClick={function(){setMenuOpen(false);}} style={{position:"fixed",inset:0,zIndex:99}}/>
                <div style={{position:"absolute",right:0,bottom:"calc(100% + 4px)",background:"#fff",borderRadius:8,border:"1px solid #E2E9ED",boxShadow:"0 8px 24px rgba(0,37,74,0.12)",zIndex:100,minWidth:180,overflow:"hidden"}}>
                  <div style={{padding:"8px 12px 4px",fontSize:10,color:T.faint,letterSpacing:"1.2px",textTransform:"uppercase",fontFamily:FONT}}>Add to collection</div>
                  {collections.map(function(col){
                    const inCol=col.courses.includes(course.id);
                    return(
                      <button key={col.id} onClick={function(){if(inCol)onRemoveFromCollection(col.id,course.id);else onAddToCollection(col.id,course.id);setMenuOpen(false);}} style={{width:"100%",padding:"8px 12px",background:"transparent",border:"none",borderTop:"1px solid #f0f0f0",fontSize:12,color:inCol?T.kiwi:T.midnight,cursor:"pointer",fontFamily:FONT,textAlign:"left",display:"flex",alignItems:"center",gap:8}} onMouseEnter={function(e){e.currentTarget.style.background=T.greyPale;}} onMouseLeave={function(e){e.currentTarget.style.background="transparent";}}>
                        <span style={{width:8,height:8,borderRadius:2,background:col.color,flexShrink:0}}/>
                        {col.name}
                        {inCol&&<Icon name="checkmark" size={10} color={T.kiwi} style={{marginLeft:"auto"}}/>}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Saved(props){
  const savedIds=props.savedIds, onToggleSave=props.onToggleSave, onAssigned=props.onAssigned, allClasses=props.allClasses, setScreen=props.setScreen, setSelectedCourse=props.setSelectedCourse;
  const [collections,setCollections]=useState(INIT_COLLECTIONS);
  const [activeCol,setActiveCol]=useState("all");
  const [newColName,setNewColName]=useState("");
  const [showNewCol,setShowNewCol]=useState(false);
  const [shareModal,setShareModal]=useState(null);
  const [assignModal,setAssignModal]=useState(null);
  const COL_COLORS=["#01892E","#236CFF","#C47A0A","#7B5EA7","#00B8A3","#D93025"];
  const savedCourses=COURSES.filter(function(c){return savedIds.includes(c.id);});
  const activeCollection=collections.find(function(c){return c.id===activeCol;});
  const visibleCourses=activeCol==="all"?savedCourses:savedCourses.filter(function(c){return activeCollection&&activeCollection.courses.includes(c.id);});
  function createCollection(){
    if(!newColName.trim())return;
    const nc={id:"c"+Date.now(),name:newColName.trim(),color:T.qboBlue,courses:[]};
    setCollections(function(p){return [...p,nc];});setNewColName("");setShowNewCol(false);
    toast("Collection created");
  }
  function addToCollection(colId,courseId){setCollections(function(p){return p.map(function(c){return c.id===colId?{...c,courses:c.courses.includes(courseId)?c.courses:[...c.courses,courseId]}:c;});});toast("Added to collection");}
  function removeFromCollection(colId,courseId){setCollections(function(p){return p.map(function(c){return c.id===colId?{...c,courses:c.courses.filter(function(x){return x!==courseId;})}:c;});});toast("Removed","warning");}
  if(savedCourses.length===0){
    return(
      <div style={{height:"100%",display:"flex",alignItems:"center",justifyContent:"center",background:T.bg}}>
        <EmptyState emoji="🔖" title="No saved content yet" desc="Save courses, simulations, and activities to build your personal library. Organize them into collections and assign with one click." action={function(){setScreen("catalog");}} actionLabel="Browse Catalog"/>
      </div>
    );
  }
  return(
    <div style={{height:"100%",display:"flex",overflow:"hidden"}}>
      {assignModal&&<AssignModal course={assignModal} onClose={function(){setAssignModal(null);}} onAssigned={onAssigned} allClasses={allClasses}/>}
      {shareModal&&<ShareModal col={shareModal} onClose={function(){setShareModal(null);}}/>}
      <div style={{width:220,flexShrink:0,borderRight:"1px solid #E2E9ED",background:"#fff",display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <div style={{padding:"16px 14px 10px",flexShrink:0}}>
          <div style={{fontSize:14,fontWeight:500,color:T.midnight,fontFamily:FONT,marginBottom:14}}>My Library</div>
          <button onClick={function(){setActiveCol("all");}} style={{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",padding:"8px 10px",borderRadius:6,border:"none",background:activeCol==="all"?T.greyPale:"transparent",color:activeCol==="all"?T.midnight:T.muted,fontSize:12,fontWeight:activeCol==="all"?500:400,cursor:"pointer",fontFamily:FONT,marginBottom:2}} onMouseEnter={function(e){if(activeCol!=="all")e.currentTarget.style.background=T.greyPale;}} onMouseLeave={function(e){if(activeCol!=="all")e.currentTarget.style.background="transparent";}}>
            <span style={{display:"flex",alignItems:"center",gap:7}}><Icon name="star" size={13} color={activeCol==="all"?T.midnight:T.faint}/>All Saved</span>
            <span style={{background:"#E2E9ED",color:T.faint,borderRadius:3,fontSize:9.5,padding:"1px 6px"}}>{savedCourses.length}</span>
          </button>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"0 14px"}}>
          <Lbl sx={{marginBottom:8}}>Collections</Lbl>
          {collections.map(function(col){
            const cnt=col.courses.filter(function(id){return savedIds.includes(id);}).length;
            const isActive=activeCol===col.id;
            return(
              <div key={col.id} style={{marginBottom:2}}>
                <button onClick={function(){setActiveCol(col.id);}} style={{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",padding:"8px 10px",borderRadius:6,border:"none",background:isActive?T.greyPale:"transparent",color:isActive?T.midnight:T.muted,fontSize:12,fontWeight:isActive?500:400,cursor:"pointer",fontFamily:FONT}} onMouseEnter={function(e){if(!isActive)e.currentTarget.style.background=T.greyPale;}} onMouseLeave={function(e){if(!isActive)e.currentTarget.style.background="transparent";}}>
                  <span style={{display:"flex",alignItems:"center",gap:7,minWidth:0,overflow:"hidden"}}>
                    <span style={{width:8,height:8,borderRadius:2,background:col.color,flexShrink:0}}/>
                    <span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{col.name}</span>
                  </span>
                  <span style={{background:"#E2E9ED",color:T.faint,borderRadius:3,fontSize:9.5,padding:"1px 6px",flexShrink:0}}>{cnt}</span>
                </button>
              </div>
            );
          })}
          {showNewCol?(
            <div style={{marginTop:8,display:"flex",flexDirection:"column",gap:6}}>
              <input value={newColName} onChange={function(e){setNewColName(e.target.value);}} onKeyDown={function(e){if(e.key==="Enter")createCollection();if(e.key==="Escape"){setShowNewCol(false);setNewColName("");}}} placeholder="Collection name" autoFocus style={{width:"100%",padding:"7px 10px",background:"#fff",border:"1.5px solid #E2E9ED",borderRadius:5,fontSize:12,color:T.midnight,fontFamily:FONT,outline:"none",boxSizing:"border-box"}}/>
              <div style={{display:"flex",gap:5}}>{COL_COLORS.map(function(c){return <div key={c} style={{width:16,height:16,borderRadius:4,background:c,cursor:"pointer"}}/>;})}</div>
              <div style={{display:"flex",gap:5}}>
                <button onClick={createCollection} style={{flex:1,padding:"6px",borderRadius:5,background:T.midnight,color:"#fff",border:"none",fontSize:11,cursor:"pointer",fontFamily:FONT}}>Create</button>
                <button onClick={function(){setShowNewCol(false);setNewColName("");}} style={{flex:1,padding:"6px",borderRadius:5,background:"transparent",color:T.muted,border:"1px solid #E2E9ED",fontSize:11,cursor:"pointer",fontFamily:FONT}}>Cancel</button>
              </div>
            </div>
          ):(
            <button onClick={function(){setShowNewCol(true);}} style={{display:"flex",alignItems:"center",gap:6,width:"100%",padding:"8px 10px",borderRadius:6,border:"none",background:"transparent",color:T.faint,fontSize:12,cursor:"pointer",fontFamily:FONT,marginTop:6}} onMouseEnter={function(e){e.currentTarget.style.color=T.midnight;}} onMouseLeave={function(e){e.currentTarget.style.color=T.faint;}}>
              <Icon name="plus" size={11} color="currentColor"/> New Collection
            </button>
          )}
        </div>
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"20px 24px",background:T.bg}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <div>
            <div style={{fontSize:14,fontWeight:500,color:T.midnight,fontFamily:FONT}}>{activeCol==="all"?"All Saved":(activeCollection&&activeCollection.name)}</div>
            <div style={{fontSize:11.5,color:T.muted,fontFamily:FONT,marginTop:2}}>{visibleCourses.length} item{visibleCourses.length!==1?"s":""}</div>
          </div>
          {activeCol!=="all"&&(
            <button onClick={function(){setShareModal(activeCollection);}} style={{display:"flex",alignItems:"center",gap:6,padding:"7px 14px",borderRadius:6,background:"#fff",border:"1px solid #E2E9ED",fontSize:12,color:T.muted,cursor:"pointer",fontFamily:FONT}} onMouseEnter={function(e){e.currentTarget.style.borderColor=T.midnight;e.currentTarget.style.color=T.midnight;}} onMouseLeave={function(e){e.currentTarget.style.borderColor="#E2E9ED";e.currentTarget.style.color=T.muted;}}>
              <Icon name="send" size={12} color="currentColor"/> Share Collection
            </button>
          )}
        </div>
        {visibleCourses.length===0?(
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"60%"}}>
            <EmptyState emoji="📂" title="This collection is empty" desc="Browse your saved items and add them to this collection, or head to the catalog to save more content." action={function(){setActiveCol("all");}} actionLabel="View All Saved" secondaryAction={function(){setScreen("catalog");}} secondaryLabel="Browse Catalog"/>
          </div>
        ):(
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:12}}>
            {visibleCourses.map(function(course){
              return <SavedCard key={course.id} course={course} collections={collections} onToggleSave={onToggleSave} onAssign={function(){setAssignModal(course);}} onAddToCollection={addToCollection} onRemoveFromCollection={removeFromCollection} onView={function(){setSelectedCourse(course);setScreen("catalog");}}/>;
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function Home(props){
  const setScreen=props.setScreen, setSelectedCourse=props.setSelectedCourse, onAssigned=props.onAssigned, allClasses=props.allClasses, assignments=props.assignments, savedIds=props.savedIds, onToggleSave=props.onToggleSave;
  const [activeType,setActiveType]=useState("All");
  const totalAssignments=Object.values(assignments||{}).flat();
  const avgCompletion=allClasses&&allClasses.length>0?Math.round(allClasses.reduce(function(s,c){return s+c.progress;},0)/allClasses.length):0;
  const visibleClasses=(allClasses||[]).slice(0,3);
  const filtered=COURSES.filter(function(c){return activeType==="All"||c.type===activeType;});
  return(
    <div style={{height:"100%",overflowY:"auto",background:T.bg}}>
      <div style={{background:"#fff",padding:"36px 36px 48px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",bottom:"-380px",left:"50%",transform:"translateX(-50%)",width:"100%",height:"420px",background:"linear-gradient(106deg,#5BEF76 7%,#38E8F6 36%,#38E8F6 74%,#236CFF 100%)",filter:"blur(120px)",opacity:0.7,pointerEvents:"none"}}/>
        <div style={{position:"relative"}}>
          <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:10}}><Icon name="aiSparkles" size={16} color={T.blue}/><span style={{color:T.midnight,fontSize:14,fontFamily:FONT}}>Intuit Intelligence</span></div>
          <h1 style={{fontSize:42,fontWeight:400,color:"#000",fontFamily:FONT,letterSpacing:"-1.5px",lineHeight:1.15,marginBottom:14}}>Good morning, Ms. Rivera</h1>
          <p style={{color:T.muted,fontSize:16,lineHeight:1.5,maxWidth:500,fontFamily:FONT,marginBottom:40,fontWeight:400}}>75+ hours of free financial literacy curriculum. Assign to any class in two clicks.</p>
          <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
            <button onClick={function(){setScreen("assist");}} style={{display:"inline-flex",alignItems:"center",gap:7,padding:"10px 24px",borderRadius:4,fontSize:13,fontFamily:FONT,fontWeight:500,background:T.midnight,color:"#fff",border:"none",cursor:"pointer",transition:"background .15s,transform .15s"}}
              onMouseEnter={function(e){e.currentTarget.style.background="#1a3a5c";e.currentTarget.style.transform="translateY(-2px)";}} onMouseLeave={function(e){e.currentTarget.style.background=T.midnight;e.currentTarget.style.transform="translateY(0)";}}>
              <Icon name="aiSparkles" size={13} color="#fff"/> Ask AI to recommend a lesson
            </button>
            <button onClick={function(){setScreen("classes");}} style={{display:"inline-flex",alignItems:"center",gap:7,padding:"9px 23px",borderRadius:4,fontSize:13,fontFamily:FONT,fontWeight:500,background:"transparent",color:T.midnight,border:"1.5px solid "+T.midnight,cursor:"pointer",transition:"background .15s,transform .15s"}}
              onMouseEnter={function(e){e.currentTarget.style.background="rgba(0,37,74,0.06)";e.currentTarget.style.transform="translateY(-2px)";}} onMouseLeave={function(e){e.currentTarget.style.background="transparent";e.currentTarget.style.transform="translateY(0)";}}>
              View My Classes <Icon name="arrowRight" size={13} color={T.midnight}/>
            </button>
          </div>
        </div>
      </div>
      <div style={{background:"#fff",borderBottom:"1px solid #E2E9ED",padding:"16px 36px",display:"flex",gap:12,overflowX:"auto"}}>
        <StatCard onClick={function(){setScreen("classes");}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
            <div><Lbl sx={{marginBottom:4}}>Active Classes</Lbl><div style={{fontSize:24,fontWeight:400,color:T.midnight,fontFamily:FONT,letterSpacing:"-0.5px",lineHeight:1}}>{(allClasses||[]).length}</div></div>
            <span style={{fontSize:10.5,color:T.kiwi,background:T.kiwiPale,borderRadius:100,padding:"2px 8px",fontFamily:FONT,fontWeight:500}}>this sem</span>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:5}}>
            {visibleClasses.map(function(c,i){
              return(
                <div key={i}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}>
                    <span style={{fontSize:10,color:T.muted,fontFamily:FONT,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"75%"}}>{c.name}</span>
                    <span style={{fontSize:10,color:T.muted,fontFamily:FONT}}>{c.progress}%</span>
                  </div>
                  <ProgressBar pct={c.progress} color={c.progress>75?T.qboTeal:c.progress>55?T.qboBlue:T.qboPurple} h={3}/>
                </div>
              );
            })}
          </div>
        </StatCard>
        <StatCard onClick={function(){setScreen("classes");}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
            <div><Lbl sx={{marginBottom:4}}>Students Enrolled</Lbl><div style={{fontSize:24,fontWeight:400,color:T.midnight,fontFamily:FONT,letterSpacing:"-0.5px",lineHeight:1}}>74</div></div>
            <span style={{fontSize:10.5,color:T.error,background:"rgba(217,48,37,0.08)",borderRadius:100,padding:"2px 8px",fontFamily:FONT,fontWeight:500}}>7 need help</span>
          </div>
          <div style={{marginBottom:8}}><div style={{display:"flex",borderRadius:100,overflow:"hidden",height:8,gap:1}}><div style={{flex:51,background:T.qboTeal}}/><div style={{flex:16,background:T.qboPurple}}/><div style={{flex:7,background:T.qboMagenta}}/></div></div>
          <div style={{display:"flex",gap:10}}>{[{c:T.qboTeal,l:"On track",v:51},{c:T.qboPurple,l:"Support",v:16},{c:T.qboMagenta,l:"At risk",v:7}].map(function(s,i){return <div key={i} style={{display:"flex",alignItems:"center",gap:4}}><span style={{width:6,height:6,borderRadius:"50%",background:s.c,flexShrink:0,display:"inline-block"}}/><span style={{fontSize:10,color:T.muted,fontFamily:FONT}}>{s.v} {s.l}</span></div>;})}</div>
        </StatCard>
        <StatCard onClick={function(){setScreen("classes");}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
            <div><Lbl sx={{marginBottom:4}}>Active Assignments</Lbl><div style={{fontSize:24,fontWeight:400,color:T.midnight,fontFamily:FONT,letterSpacing:"-0.5px",lineHeight:1}}>{totalAssignments.length}</div></div>
            <span style={{fontSize:10.5,color:T.warning,background:"rgba(196,122,10,0.08)",borderRadius:100,padding:"2px 8px",fontFamily:FONT,fontWeight:500}}>2 due soon</span>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:6}}>
            {totalAssignments.slice(0,3).map(function(a,i){const pct=a.total>0?Math.round(a.completed/a.total*100):0;return(<div key={i}><div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}><span style={{fontSize:10,color:T.muted,fontFamily:FONT,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"75%"}}>{a.course}</span><span style={{fontSize:10,color:T.muted,fontFamily:FONT}}>{a.completed}/{a.total}</span></div><ProgressBar pct={pct} color={pct>70?T.qboTeal:pct>40?T.qboBlue:T.qboPurple} h={3}/></div>);})}
            {totalAssignments.length===0&&<div style={{fontSize:10,color:T.faint,fontFamily:FONT}}>No active assignments yet</div>}
          </div>
        </StatCard>
        <StatCard>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
            <div><Lbl sx={{marginBottom:4}}>Avg Completion</Lbl><div style={{fontSize:24,fontWeight:400,color:T.midnight,fontFamily:FONT,letterSpacing:"-0.5px",lineHeight:1}}>{avgCompletion}%</div></div>
            <span style={{fontSize:10.5,color:T.kiwi,background:T.kiwiPale,borderRadius:100,padding:"2px 8px",fontFamily:FONT,fontWeight:500}}>+6% week</span>
          </div>
          <Sparkline id="spark-home"/>
          <div style={{display:"flex",justifyContent:"space-between",marginTop:2}}><span style={{fontSize:9.5,color:T.faint,fontFamily:FONT}}>6 weeks ago</span><span style={{fontSize:9.5,color:T.faint,fontFamily:FONT}}>This week</span></div>
        </StatCard>
      </div>
      <div style={{padding:"28px 36px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <span style={{fontSize:14,fontWeight:500,color:T.midnight,fontFamily:FONT}}>Explore</span>
          <button onClick={function(){setScreen("catalog");}} style={{background:"none",border:"none",color:T.blue,fontSize:11.5,cursor:"pointer",fontFamily:FONT,display:"flex",alignItems:"center",gap:4}}>Browse all <Icon name="arrowRight" size={12} color={T.blue}/></button>
        </div>
        <div style={{display:"flex",gap:6,marginBottom:20,overflowX:"auto",paddingBottom:2}}>
          {TYPE_TABS.map(function(t){
            return(
              <button key={t} onClick={function(){setActiveType(t);}}
                style={{padding:"5px 14px",borderRadius:5,border:"1.5px solid "+(activeType===t?T.midnight:"#E2E9ED"),background:activeType===t?T.midnight:"#fff",color:activeType===t?"#fff":T.muted,fontSize:11.5,fontWeight:activeType===t?500:400,cursor:"pointer",fontFamily:FONT,whiteSpace:"nowrap",flexShrink:0,transition:"all .15s"}}
                onMouseEnter={function(e){if(activeType!==t){e.currentTarget.style.background=T.greyPale;e.currentTarget.style.borderColor=T.muted;}}}
                onMouseLeave={function(e){if(activeType!==t){e.currentTarget.style.background="#fff";e.currentTarget.style.borderColor="#E2E9ED";}}}>{t}</button>
            );
          })}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(276px,1fr))",gap:12}}>
          {filtered.map(function(c){return <CourseCard key={c.id} course={c} onAssigned={onAssigned} allClasses={allClasses} savedIds={savedIds} onToggleSave={onToggleSave} onClick={function(){setSelectedCourse(c);setScreen("catalog");}}/>;  })}
        </div>
      </div>
    </div>
  );
}

function Catalog(props){
  const selectedCourse=props.selectedCourse, setSelectedCourse=props.setSelectedCourse, onAssigned=props.onAssigned, allClasses=props.allClasses, savedIds=props.savedIds, onToggleSave=props.onToggleSave;
  const [activeType,setActiveType]=useState("All");
  const [search,setSearch]=useState("");
  const filtered=COURSES.filter(function(c){return (activeType==="All"||c.type===activeType)&&(!search||c.title.toLowerCase().includes(search.toLowerCase()));});
  if(selectedCourse)return <CourseDetail course={selectedCourse} onBack={function(){setSelectedCourse(null);}} onAssigned={onAssigned} allClasses={allClasses} savedIds={savedIds} onToggleSave={onToggleSave}/>;
  return(
    <div style={{height:"100%",display:"flex",overflow:"hidden"}}>
      <div style={{width:210,flexShrink:0,borderRight:"1px solid #E2E9ED",background:"#fff",padding:"20px 14px",overflowY:"auto",display:"flex",flexDirection:"column",gap:2}}>
        <Lbl sx={{marginBottom:8}}>Content Type</Lbl>
        {TYPE_TABS.map(function(t){return <button key={t} onClick={function(){setActiveType(t);}} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 10px",borderRadius:5,border:"none",background:activeType===t?T.greyPale:"transparent",color:activeType===t?T.midnight:T.muted,fontSize:12,fontWeight:activeType===t?500:400,cursor:"pointer",fontFamily:FONT,textAlign:"left"}} onMouseEnter={function(e){if(activeType!==t)e.currentTarget.style.background=T.greyPale;}} onMouseLeave={function(e){if(activeType!==t)e.currentTarget.style.background="transparent";}}>{t}<span style={{background:"#E2E9ED",color:T.faint,borderRadius:3,fontSize:9.5,padding:"1px 6px"}}>{t==="All"?COURSES.length:COURSES.filter(function(x){return x.type===t;}).length}</span></button>;})}
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"20px 24px"}}>
        <div style={{display:"flex",gap:12,marginBottom:20,alignItems:"center"}}>
          <div style={{flex:1,maxWidth:380,position:"relative",display:"flex",alignItems:"center"}}>
            <Icon name="search" size={14} color={T.faint} style={{position:"absolute",left:12}}/>
            <input value={search} onChange={function(e){setSearch(e.target.value);}} placeholder="Search content..." style={{width:"100%",background:"#fff",border:"1.5px solid #E2E9ED",borderRadius:5,color:T.midnight,padding:"9px 16px 9px 36px",fontSize:13,fontFamily:FONT,outline:"none"}}/>
          </div>
          <span style={{fontSize:11.5,color:T.faint,fontFamily:FONT}}>{filtered.length} results</span>
        </div>
        {filtered.length===0?(
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"60%"}}>
            <EmptyState emoji="🔍" title="No results found" desc={"No content matches \""+search+"\". Try a different search term or browse by content type."} action={function(){setSearch("");setActiveType("All");}} actionLabel="Clear Search"/>
          </div>
        ):(
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(256px,1fr))",gap:12}}>
            {filtered.map(function(c){return <CourseCard key={c.id} course={c} onAssigned={onAssigned} allClasses={allClasses} savedIds={savedIds} onToggleSave={onToggleSave} onClick={function(){setSelectedCourse(c);}}/>;  })}
          </div>
        )}
      </div>
    </div>
  );
}

function CourseDetail(props){
  const course=props.course, onBack=props.onBack, onAssigned=props.onAssigned, allClasses=props.allClasses, savedIds=props.savedIds, onToggleSave=props.onToggleSave;
  const firstClass=(allClasses||INIT_CLASSES)[0];
  const [sel,setSel]=useState(firstClass?firstClass.id:1);
  const [expandedMod,setExpandedMod]=useState(null);
  const [assignModal,setAssignModal]=useState(null);
  const [previewModal,setPreviewModal]=useState(null);
  const [activeUnit,setActiveUnit]=useState(0);
  const classes=allClasses||INIT_CLASSES;
  const units=course.units||[];
  const activeModules=units[activeUnit]?units[activeUnit].modules:[];
  const isSaved=savedIds&&savedIds.includes(course.id);
  return(
    <>
      {assignModal&&<AssignModal course={course} classId={assignModal.classId} label={assignModal.label} onClose={function(){setAssignModal(null);}} onAssigned={onAssigned} allClasses={allClasses}/>}
      {previewModal&&<PreviewModal contentType={previewModal.contentType} moduleName={previewModal.moduleName} courseTitle={course.title} courseColor={course.color} onClose={function(){setPreviewModal(null);}} onAssign={function(){setPreviewModal(null);setAssignModal({label:previewModal.moduleName+" — "+previewModal.contentType});}}/>}
      <div style={{height:"100%",overflowY:"auto",background:T.bg}}>
        <div style={{background:"#fff",padding:"28px 32px 36px",position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",bottom:"-420px",left:"50%",transform:"translateX(-50%)",width:"90%",height:"300px",background:"linear-gradient(106deg,#5BEF76 7%,#38E8F6 36%,#38E8F6 74%,#236CFF 100%)",filter:"blur(140px)",pointerEvents:"none"}}/>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20,position:"relative"}}>
            <button onClick={onBack} style={{background:"rgba(0,0,0,0.06)",border:"1px solid #E2E9ED",color:T.muted,borderRadius:5,padding:"6px 12px",fontSize:11,cursor:"pointer",fontFamily:FONT,display:"flex",alignItems:"center",gap:6}}><Icon name="chevronLeft" size={12} color={T.muted}/> Back to Catalog</button>
            {onToggleSave&&<button onClick={function(){onToggleSave(course.id);}} style={{display:"flex",alignItems:"center",gap:6,padding:"6px 14px",borderRadius:6,background:isSaved?T.kiwiPale:"#fff",border:"1px solid "+(isSaved?T.kiwi:"#E2E9ED"),fontSize:12,color:isSaved?T.kiwi:T.muted,cursor:"pointer",fontFamily:FONT,fontWeight:500}}><Icon name="star" size={13} color={isSaved?"#FFD700":T.faint}/>{isSaved?"Saved":"Save"}</button>}
          </div>
          <div style={{display:"flex",gap:18,alignItems:"flex-start",position:"relative"}}>
            <div style={{width:44,height:44,borderRadius:10,background:course.color+"18",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name={course.icon} size={22} color={course.color}/></div>
            <div>
              <div style={{display:"flex",gap:8,marginBottom:10}}>
                <span style={{background:course.color+"14",color:course.color,borderRadius:4,padding:"2px 8px",fontSize:10,fontWeight:500,letterSpacing:".4px",textTransform:"uppercase",fontFamily:FONT}}>{course.type}</span>
                {course.subject&&<span style={{background:T.greyPale,color:T.muted,borderRadius:4,padding:"2px 8px",fontSize:10,fontWeight:500,letterSpacing:".4px",textTransform:"uppercase",fontFamily:FONT}}>{course.subject}</span>}
              </div>
              <h1 style={{fontSize:28,fontWeight:400,color:"#000",fontFamily:FONT,letterSpacing:"-.5px",marginBottom:8}}>{course.title}</h1>
              <p style={{color:T.muted,fontSize:13,lineHeight:1.65,fontFamily:FONT,maxWidth:480,fontWeight:400}}>{course.desc}</p>
              <div style={{display:"flex",gap:16,marginTop:12,fontSize:11.5,color:T.muted,fontFamily:FONT}}>
                <span style={{display:"flex",alignItems:"center",gap:5}}><Icon name="calendar" size={13} color={T.muted}/>{course.duration}</span>
                <span style={{display:"flex",alignItems:"center",gap:5}}><Icon name="book" size={13} color={T.muted}/>{course.lessons} lessons</span>
                <span>{course.level}</span><span>{course.standards}</span>
              </div>
            </div>
          </div>
        </div>
        <div style={{padding:"24px 32px",display:"grid",gridTemplateColumns:"1fr 280px",gap:20}}>
          <div>
            {units.length>1&&(
              <div style={{display:"flex",gap:2,marginBottom:16,background:"#fff",padding:4,borderRadius:8,border:"1px solid #E2E9ED",width:"fit-content",flexWrap:"wrap"}}>
                {units.map(function(u,i){
                  return(
                    <button key={u.id} onClick={function(){setActiveUnit(i);setExpandedMod(null);}}
                      style={{padding:"7px 14px",borderRadius:6,fontSize:12,fontWeight:activeUnit===i?500:400,background:activeUnit===i?T.midnight:"transparent",color:activeUnit===i?"#fff":T.muted,border:"none",cursor:"pointer",fontFamily:FONT,whiteSpace:"nowrap"}}
                      onMouseEnter={function(e){if(activeUnit!==i)e.currentTarget.style.background=T.greyPale;}}
                      onMouseLeave={function(e){if(activeUnit!==i)e.currentTarget.style.background="transparent";}}>
                      {u.label}
                    </button>
                  );
                })}
              </div>
            )}
            <Lbl sx={{marginBottom:14}}>Lessons in {units[activeUnit]?units[activeUnit].label:"this unit"}</Lbl>
            <div style={{display:"flex",flexDirection:"column",gap:7}}>
              {activeModules.map(function(m,i){
                const isOpen=expandedMod===i;
                const contents=getModuleContent(i);
                return(
                  <div key={i} style={{borderRadius:7,border:"1px solid "+(isOpen?course.color+"66":"#E2E9ED"),overflow:"hidden",background:"#fff"}}>
                    <div onClick={function(){setExpandedMod(isOpen?null:i);}} style={{padding:"14px 18px",display:"flex",alignItems:"center",gap:12,cursor:"pointer",background:"#fff"}} onMouseEnter={function(e){e.currentTarget.style.background=T.greyPale;}} onMouseLeave={function(e){e.currentTarget.style.background="#fff";}}>
                      <div style={{width:26,height:26,borderRadius:5,background:isOpen?(course.color+"18"):T.greyPale,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,color:isOpen?course.color:T.muted,flexShrink:0,fontFamily:FONT,fontWeight:500}}>{i+1}</div>
                      <div style={{flex:1}}><div style={{fontSize:13,color:T.midnight,fontFamily:FONT,fontWeight:500}}>{m}</div><div style={{fontSize:11,color:T.muted,fontFamily:FONT,marginTop:2}}>{contents.map(function(c){return c.type;}).join(" · ")}</div></div>
                      <div style={{display:"flex",alignItems:"center",gap:10}}><Btn v="outline" sm onClick={function(e){e.stopPropagation();setAssignModal({label:m});}}>Assign</Btn><Icon name={isOpen?"chevronDown":"chevronRight"} size={12} color={T.faint}/></div>
                    </div>
                    {isOpen&&(
                      <div style={{borderTop:"1px solid "+course.color+"33",background:"#fff"}}>
                        {contents.map(function(c,j){
                          return(
                            <div key={j} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 18px 11px 56px",borderBottom:j<contents.length-1?"1px solid #E2E9ED":"none",background:"#fff"}} onMouseEnter={function(e){e.currentTarget.style.background=T.greyPale;}} onMouseLeave={function(e){e.currentTarget.style.background="#fff";}}>
                              <div style={{width:28,height:28,borderRadius:6,background:c.color+"14",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,flexShrink:0}}>{c.icon}</div>
                              <div style={{flex:1}}><div style={{fontSize:12,color:T.midnight,fontFamily:FONT,fontWeight:500}}>{c.type}</div><div style={{fontSize:11,color:T.muted,fontFamily:FONT,marginTop:1}}>{c.desc}</div></div>
                              <div style={{display:"flex",gap:6}}>
                                <button onClick={function(){setPreviewModal({contentType:c.type,moduleName:m});}} style={{background:"transparent",border:"1px solid #E2E9ED",borderRadius:4,padding:"4px 12px",fontSize:11,color:T.muted,cursor:"pointer",fontFamily:FONT}}>Preview</button>
                                <button onClick={function(){setAssignModal({label:m+" — "+c.type});}} style={{background:T.midnight,border:"none",borderRadius:4,padding:"4px 12px",fontSize:11,color:"#fff",cursor:"pointer",fontFamily:FONT}}>Assign</button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            <div style={{background:"#fff",borderRadius:8,padding:"20px",border:"1px solid #E2E9ED",position:"sticky",top:0}}>
              <div style={{fontSize:13,fontWeight:500,color:T.midnight,marginBottom:16}}>Assign Full {course.type}</div>
              <div style={{marginBottom:12}}><Lbl sx={{marginBottom:6}}>Select Class</Lbl><select value={sel} onChange={function(e){setSel(Number(e.target.value));}} style={{width:"100%",background:"#fff",border:"1.5px solid #E2E9ED",borderRadius:5,color:T.midnight,padding:"8px 12px",fontSize:12,fontFamily:FONT,outline:"none"}}>{classes.map(function(c){return <option key={c.id} value={c.id}>{c.name}</option>;})}</select></div>
              <div style={{marginBottom:16}}><Lbl sx={{marginBottom:6}}>Due Date</Lbl><input type="date" style={{width:"100%",background:"#fff",border:"1.5px solid #E2E9ED",borderRadius:5,color:T.midnight,padding:"8px 12px",fontSize:12,fontFamily:FONT,outline:"none",boxSizing:"border-box"}}/></div>
              <Btn v="dark" full onClick={function(){if(onAssigned)onAssigned([sel],{course:course.title,courseId:course.id,module:"Full Course",due:"No due date",completed:0,total:(classes.find(function(c){return c.id===sel;})||{}).students||0});toast(course.title+" assigned");}} sx={{borderRadius:5,marginBottom:8}}>Assign Full {course.type}</Btn>
              <Btn v="outline" full sm onClick={function(){toast("Saved to drafts","warning");}} sx={{borderRadius:5}}>Save to Drafts</Btn>
              <div style={{marginTop:14,padding:"10px 12px",background:T.kiwiPale,borderRadius:5,fontSize:11,color:T.kiwi,lineHeight:1.6,display:"flex",alignItems:"flex-start",gap:8}}><Icon name="circleCheck" size={13} color={T.kiwi} style={{marginTop:1,flexShrink:0}}/> 100% free · Standards-aligned · LMS compatible</div>
            </div>
            <div style={{padding:"2px",borderRadius:12,background:"linear-gradient(90deg,#5BEF76 0%,#38E8F6 40%,#236CFF 100%)"}}>
              <div style={{background:"#fff",borderRadius:10,padding:"16px"}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}><div style={{width:28,height:28,borderRadius:"50%",background:T.midnight,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name="aiSparkles" size={13} color={T.kiwiBright}/></div><span style={{fontSize:13,color:T.midnight,fontWeight:500}}>AI Suggestion</span></div>
                <p style={{fontSize:13,color:T.muted,lineHeight:1.65,marginBottom:12,fontWeight:400}}>Pair this with <span style={{color:T.blue,fontWeight:500}}>TaxCaster Simulation</span> for a complete personal finance unit.</p>
                <button style={{background:"transparent",border:"none",color:T.blue,padding:"0",fontSize:13,cursor:"pointer",fontFamily:FONT,fontWeight:500,display:"flex",alignItems:"center",gap:5}}>Add TaxCaster <Icon name="arrowRight" size={12} color={T.blue}/></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Classes(props){
  const classes=props.classes, setClasses=props.setClasses, assignments=props.assignments, onAssigned=props.onAssigned, onRemoveAssignment=props.onRemoveAssignment, onClassCreated=props.onClassCreated, connectedList=props.connectedList||[];
  const [expanded,setExpanded]=useState(null);
  const [activeTab,setActiveTab]=useState({});
  const [assignModal,setAssignModal]=useState(null);
  const [createModal,setCreateModal]=useState(false);
  const [addStudentModal,setAddStudentModal]=useState(null);
  const [classStudents,setClassStudents]=useState({1:INIT_STUDENTS,2:INIT_STUDENTS,3:INIT_STUDENTS});
  const [openMenu,setOpenMenu]=useState(null);
  const [confirmDelete,setConfirmDelete]=useState(null);
  const [panelStudent,setPanelStudent]=useState(null);
  function getTab(id){return activeTab[id]||"roster";}
  function setTab(id,t){setActiveTab(function(p){return {...p,[id]:t};});}
  function handleStudentsAdded(cid,ns){setClassStudents(function(p){return {...p,[cid]:[...(p[cid]||[]),...ns]};});}
  function handleDeleteClass(cid){setClasses(function(p){return p.filter(function(c){return c.id!==cid;});});setOpenMenu(null);setConfirmDelete(null);if(expanded===cid)setExpanded(null);toast("Class deleted","warning");}
  const allAssignments=Object.values(assignments||{}).flat();
  const avgCompletion=classes.length>0?Math.round(classes.reduce(function(s,c){return s+c.progress;},0)/classes.length):0;
  return(
    <>
      {assignModal&&<AssignModal classId={assignModal.classId} onClose={function(){setAssignModal(null);}} onAssigned={onAssigned} allClasses={classes}/>}
      {createModal&&<CreateClassModal onClose={function(){setCreateModal(false);}} onCreated={onClassCreated}/>}
      {addStudentModal&&<AddStudentModal cls={classes.find(function(c){return c.id===addStudentModal;})||{name:""}} onClose={function(){setAddStudentModal(null);}} onStudentsAdded={function(s){handleStudentsAdded(addStudentModal,s);}}/>}
      {panelStudent&&<StudentPanel student={panelStudent.student} clsName={panelStudent.clsName} onClose={function(){setPanelStudent(null);}} onRemove={function(sid){setClassStudents(function(p){return {...p,[panelStudent.clsId]:p[panelStudent.clsId].filter(function(s){return s.id!==sid;})};});setPanelStudent(null);}}/>}
      <div style={{padding:"24px 28px",overflowY:"auto",height:"100%",background:T.bg}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
          <div><h2 style={{fontSize:14,fontWeight:500,color:T.midnight,fontFamily:FONT}}>My Classes</h2><p style={{fontSize:12,color:T.muted,marginTop:3,fontFamily:FONT}}>Manage classes, view progress, and assign content</p></div>
          <Btn v="dark" onClick={function(){setCreateModal(true);}} sx={{gap:7}}><Icon name="plus" size={13} color="#fff"/> Create Class</Btn>
        </div>
        <div style={{display:"flex",gap:12,marginBottom:20,overflowX:"auto"}}>
          <StatCard>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <div><Lbl sx={{marginBottom:4}}>Active Classes</Lbl><div style={{fontSize:24,fontWeight:400,color:T.midnight,fontFamily:FONT,letterSpacing:"-0.5px",lineHeight:1}}>{classes.length}</div></div>
              <span style={{fontSize:10.5,color:T.kiwi,background:T.kiwiPale,borderRadius:100,padding:"2px 8px",fontFamily:FONT,fontWeight:500}}>this sem</span>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:5}}>
              {classes.slice(0,3).map(function(c,i){return(<div key={i}><div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}><span style={{fontSize:10,color:T.muted,fontFamily:FONT,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"75%"}}>{c.name}</span><span style={{fontSize:10,color:T.muted,fontFamily:FONT}}>{c.progress}%</span></div><ProgressBar pct={c.progress} color={c.progress>75?T.qboTeal:c.progress>55?T.qboBlue:T.qboPurple} h={3}/></div>);})}
            </div>
          </StatCard>
          <StatCard>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <div><Lbl sx={{marginBottom:4}}>Students Enrolled</Lbl><div style={{fontSize:24,fontWeight:400,color:T.midnight,fontFamily:FONT,letterSpacing:"-0.5px",lineHeight:1}}>{classes.reduce(function(s,c){return s+c.students;},0)}</div></div>
              <span style={{fontSize:10.5,color:T.error,background:"rgba(217,48,37,0.08)",borderRadius:100,padding:"2px 8px",fontFamily:FONT,fontWeight:500}}>7 need help</span>
            </div>
            <div style={{marginBottom:8}}><div style={{display:"flex",borderRadius:100,overflow:"hidden",height:8,gap:1}}><div style={{flex:51,background:T.qboTeal}}/><div style={{flex:16,background:T.qboPurple}}/><div style={{flex:7,background:T.qboMagenta}}/></div></div>
            <div style={{display:"flex",gap:10}}>{[{c:T.qboTeal,l:"On track",v:51},{c:T.qboPurple,l:"Support",v:16},{c:T.qboMagenta,l:"At risk",v:7}].map(function(s,i){return <div key={i} style={{display:"flex",alignItems:"center",gap:4}}><span style={{width:6,height:6,borderRadius:"50%",background:s.c,flexShrink:0,display:"inline-block"}}/><span style={{fontSize:10,color:T.muted,fontFamily:FONT}}>{s.v} {s.l}</span></div>;})}</div>
          </StatCard>
          <StatCard>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <div><Lbl sx={{marginBottom:4}}>Active Assignments</Lbl><div style={{fontSize:24,fontWeight:400,color:T.midnight,fontFamily:FONT,letterSpacing:"-0.5px",lineHeight:1}}>{allAssignments.length}</div></div>
              <span style={{fontSize:10.5,color:T.warning,background:"rgba(196,122,10,0.08)",borderRadius:100,padding:"2px 8px",fontFamily:FONT,fontWeight:500}}>2 due soon</span>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              {allAssignments.slice(0,3).map(function(a,i){const pct=a.total>0?Math.round(a.completed/a.total*100):0;return(<div key={i}><div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}><span style={{fontSize:10,color:T.muted,fontFamily:FONT,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"75%"}}>{a.course}</span><span style={{fontSize:10,color:T.muted,fontFamily:FONT}}>{a.completed}/{a.total}</span></div><ProgressBar pct={pct} color={pct>70?T.qboTeal:pct>40?T.qboBlue:T.qboPurple} h={3}/></div>);})}
              {allAssignments.length===0&&<div style={{fontSize:10,color:T.faint,fontFamily:FONT}}>No active assignments yet</div>}
            </div>
          </StatCard>
          <StatCard>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <div><Lbl sx={{marginBottom:4}}>Avg Completion</Lbl><div style={{fontSize:24,fontWeight:400,color:T.midnight,fontFamily:FONT,letterSpacing:"-0.5px",lineHeight:1}}>{avgCompletion}%</div></div>
              <span style={{fontSize:10.5,color:T.kiwi,background:T.kiwiPale,borderRadius:100,padding:"2px 8px",fontFamily:FONT,fontWeight:500}}>+6% week</span>
            </div>
            <Sparkline id="spark-cls"/>
          </StatCard>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:16}}>
          {classes.length===0&&<div style={{background:"#fff",borderRadius:10,border:"1px solid #E2E9ED"}}><EmptyState emoji="🏫" title="No classes yet" desc="Create your first class to start assigning content and tracking student progress." action={function(){setCreateModal(true);}} actionLabel="+ Create your first class"/></div>}
          {classes.map(function(cls){
            const isOpen=expanded===cls.id;
            const clsAssignments=assignments[cls.id]||[];
            const roster=classStudents[cls.id]||[];
            const lmsName=CLASS_LMS_MAP[cls.id];
            const isLMSC=lmsName&&connectedList.includes(lmsName);
            return(
              <div key={cls.id} style={{background:"#fff",borderRadius:7,border:"1px solid "+(isOpen?"#236CFF55":"#E2E9ED"),overflow:"hidden",position:"relative"}}>
                <div onClick={function(){setExpanded(isOpen?null:cls.id);}} style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1.6fr 180px",padding:"16px 20px",alignItems:"center",cursor:"pointer",background:"#fff"}} onMouseEnter={function(e){e.currentTarget.style.background=T.greyPale;}} onMouseLeave={function(e){e.currentTarget.style.background="#fff";}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,minWidth:0,flexWrap:"wrap"}}>
                    <span style={{fontSize:13,fontWeight:500,color:T.midnight,fontFamily:FONT}}>{cls.name}</span>
                    {clsAssignments.length>0?<Badge label={clsAssignments.length+" assigned"} color={T.kiwi} dot/>:<Badge label="No assignments" color={T.faint}/>}
                    {isLMSC&&<LMSBadge name={lmsName}/>}
                  </div>
                  <div style={{fontSize:13,color:T.muted,fontFamily:FONT}}>{cls.grade}</div>
                  <div style={{display:"flex",alignItems:"center",gap:6}}><Icon name="person2" size={13} color={T.faint}/><span style={{fontSize:13,color:T.muted,fontFamily:FONT}}>{cls.students}</span></div>
                  <div style={{display:"flex",alignItems:"center",gap:10,paddingRight:16}}><div style={{flex:1}}><ProgressBar pct={cls.progress} color={cls.progress>75?T.qboTeal:T.qboBlue} h={5}/></div><span style={{fontSize:12,color:T.midnight,fontFamily:FONT,flexShrink:0}}>{cls.progress}%</span></div>
                  <div style={{display:"flex",gap:7,justifyContent:"flex-end",alignItems:"center"}}>
                    <Btn v="outline" sm onClick={function(e){e.stopPropagation();setAssignModal({classId:cls.id});}}>+ Assign</Btn>
                    <div style={{position:"relative"}} onClick={function(e){e.stopPropagation();}}>
                      <button onClick={function(){setOpenMenu(openMenu===cls.id?null:cls.id);setConfirmDelete(null);}} style={{width:28,height:28,borderRadius:5,background:"transparent",border:"1px solid #E2E9ED",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,color:T.muted,letterSpacing:1}} onMouseEnter={function(e){e.currentTarget.style.background=T.greyPale;}} onMouseLeave={function(e){if(openMenu!==cls.id)e.currentTarget.style.background="transparent";}}>···</button>
                      {openMenu===cls.id&&(
                        <>
                          <div onClick={function(){setOpenMenu(null);setConfirmDelete(null);}} style={{position:"fixed",inset:0,zIndex:99}}/>
                          <div style={{position:"absolute",right:0,top:"calc(100% + 4px)",background:"#fff",borderRadius:8,border:"1px solid #E2E9ED",boxShadow:"0 8px 24px rgba(0,37,74,0.12)",zIndex:100,minWidth:160,overflow:"hidden"}}>
                            {!confirmDelete&&(
                              <>
                                <button onClick={function(){toast("Edit class — coming soon","warning");}} style={{width:"100%",padding:"10px 14px",background:"transparent",border:"none",borderBottom:"1px solid #E2E9ED",fontSize:12.5,color:T.midnight,cursor:"pointer",fontFamily:FONT,textAlign:"left",display:"flex",alignItems:"center",gap:8}} onMouseEnter={function(e){e.currentTarget.style.background=T.greyPale;}} onMouseLeave={function(e){e.currentTarget.style.background="transparent";}}><Icon name="edit" size={13} color={T.muted}/> Edit Class</button>
                                <button onClick={function(){setConfirmDelete(cls.id);}} style={{width:"100%",padding:"10px 14px",background:"transparent",border:"none",fontSize:12.5,color:T.error,cursor:"pointer",fontFamily:FONT,textAlign:"left",display:"flex",alignItems:"center",gap:8}} onMouseEnter={function(e){e.currentTarget.style.background="rgba(217,48,37,0.05)";}} onMouseLeave={function(e){e.currentTarget.style.background="transparent";}}><Icon name="closeX" size={13} color={T.error}/> Delete Class</button>
                              </>
                            )}
                            {confirmDelete===cls.id&&(
                              <div style={{padding:"14px"}}>
                                <div style={{fontSize:12.5,fontWeight:500,color:T.midnight,marginBottom:4}}>Delete this class?</div>
                                <div style={{fontSize:11.5,color:T.muted,marginBottom:12,lineHeight:1.5}}>This will remove the class and all its assignments.</div>
                                <div style={{display:"flex",gap:6}}>
                                  <button onClick={function(){handleDeleteClass(cls.id);}} style={{flex:1,padding:"7px",borderRadius:5,background:T.error,color:"#fff",border:"none",fontSize:12,cursor:"pointer",fontFamily:FONT,fontWeight:500}}>Delete</button>
                                  <button onClick={function(){setConfirmDelete(null);setOpenMenu(null);}} style={{flex:1,padding:"7px",borderRadius:5,background:"transparent",color:T.muted,border:"1px solid #E2E9ED",fontSize:12,cursor:"pointer",fontFamily:FONT}}>Cancel</button>
                                </div>
                              </div>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                    <Icon name={isOpen?"chevronDown":"chevronRight"} size={12} color={T.faint}/>
                  </div>
                </div>
                {isOpen&&(
                  <div style={{borderTop:"1px solid #E2E9ED",background:"#fff"}}>
                    <div style={{display:"flex",gap:2,padding:"10px 18px",borderBottom:"1px solid #E2E9ED"}}>
                      {["roster","assignments"].map(function(t){return(<button key={t} onClick={function(){setTab(cls.id,t);}} style={{padding:"5px 16px",borderRadius:4,fontSize:11.5,fontWeight:getTab(cls.id)===t?500:400,background:getTab(cls.id)===t?T.midnight:"transparent",color:getTab(cls.id)===t?"#fff":T.muted,border:"none",cursor:"pointer",fontFamily:FONT,textTransform:"capitalize"}}>{t}{t==="assignments"&&clsAssignments.length>0&&<span style={{marginLeft:5,background:getTab(cls.id)===t?"rgba(255,255,255,0.2)":"#E2E9ED",color:getTab(cls.id)===t?"#fff":T.muted,borderRadius:100,fontSize:9,padding:"1px 6px",fontWeight:600}}>{clsAssignments.length}</span>}</button>);})}
                    </div>
                    {getTab(cls.id)==="roster"&&(
                      roster.length===0
                        ?<div style={{padding:"28px 18px",textAlign:"center",background:"#fff"}}><div style={{fontSize:13,color:T.faint,marginBottom:12}}>No students yet.</div><button onClick={function(){setAddStudentModal(cls.id);}} style={{display:"inline-flex",alignItems:"center",gap:6,padding:"8px 16px",background:T.midnight,color:"#fff",border:"none",borderRadius:6,fontSize:12,cursor:"pointer",fontFamily:FONT,fontWeight:500}}><Icon name="plus" size={12} color="#fff"/> Add Students</button></div>
                        :<div style={{background:"#fff"}}>
                          {roster.map(function(s){
                            const statusColors={excelling:T.kiwi,"on-track":"#236CFF","needs-support":T.warning,new:"#236CFF"};
                            const sc=statusColors[s.status]||T.error;
                            return(
                              <div key={s.id} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 18px",borderBottom:"1px solid #E2E9ED",cursor:"pointer",background:"#fff"}} onClick={function(){setPanelStudent({student:s,clsName:cls.name,clsId:cls.id});}} onMouseEnter={function(e){e.currentTarget.style.background=T.greyPale;}} onMouseLeave={function(e){e.currentTarget.style.background="#fff";}}>
                                <div style={{width:28,height:28,borderRadius:6,background:sc+"12",display:"flex",alignItems:"center",justifyContent:"center",color:sc,fontSize:10,flexShrink:0,fontFamily:FONT,fontWeight:600}}>{s.name.split(" ").map(function(n){return n[0];}).join("")}</div>
                                <div style={{flex:1}}><div style={{fontSize:12.5,color:T.midnight,fontFamily:FONT}}>{s.name}</div><div style={{fontSize:11,color:T.muted,fontFamily:FONT}}>{s.completed}/{s.total} lessons</div></div>
                                <div style={{width:130,display:"flex",alignItems:"center",gap:8}}><div style={{flex:1}}><ProgressBar pct={s.mastery} color={s.mastery>75?T.qboTeal:s.mastery>50?T.qboBlue:T.qboPurple} h={3}/></div><span style={{fontSize:11,color:T.muted,fontFamily:FONT,flexShrink:0}}>{s.mastery}%</span></div>
                                <Badge label={s.status.replace("-"," ")} color={sc}/>
                                {s.status==="at-risk"&&<Btn v="outline" sm onClick={function(e){e.stopPropagation();toast("Intervention assigned");}}>Help</Btn>}
                                <Icon name="chevronRight" size={11} color={T.faint}/>
                              </div>
                            );
                          })}
                          <div onClick={function(){setAddStudentModal(cls.id);}} style={{display:"flex",alignItems:"center",gap:8,padding:"12px 18px",cursor:"pointer",borderTop:"1px solid #E2E9ED"}} onMouseEnter={function(e){e.currentTarget.style.background=T.greyPale;}} onMouseLeave={function(e){e.currentTarget.style.background="transparent";}}>
                            <Icon name="plus" size={13} color={T.faint}/><span style={{fontSize:12,color:T.muted}}>Add more students</span>
                          </div>
                        </div>
                    )}
                    {getTab(cls.id)==="assignments"&&(
                      clsAssignments.length===0
                        ?<div style={{padding:"28px 18px",textAlign:"center",color:T.faint,fontSize:12,background:"#fff"}}>No active assignments.{" "}<button onClick={function(){setAssignModal({classId:cls.id});}} style={{background:"none",border:"none",color:T.blue,fontSize:12,cursor:"pointer",fontFamily:FONT,fontWeight:500}}>Assign something</button></div>
                        :clsAssignments.map(function(a,ai,arr){
                          const pct=a.total>0?Math.round(a.completed/a.total*100):0;
                          const c=COURSES.find(function(x){return x.id===a.courseId;});
                          return(
                            <div key={a.id} style={{display:"flex",alignItems:"center",gap:14,padding:"12px 18px",borderBottom:ai<arr.length-1?"1px solid #E2E9ED":"none",background:"#fff"}} onMouseEnter={function(e){e.currentTarget.style.background=T.greyPale;}} onMouseLeave={function(e){e.currentTarget.style.background="#fff";}}>
                              <div style={{width:28,height:28,borderRadius:6,background:((c&&c.color)||T.blue)+"10",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name={(c&&c.icon)||"book"} size={14} color={(c&&c.color)||T.blue}/></div>
                              <div style={{flex:1}}><div style={{fontSize:12.5,color:T.midnight,fontWeight:500}}>{a.course}</div><div style={{fontSize:11,color:T.muted}}>{a.module}</div></div>
                              <Badge label={"Due "+a.due} color={T.warning}/>
                              {a.total>0?<div style={{width:150,display:"flex",alignItems:"center",gap:8}}><div style={{flex:1}}><ProgressBar pct={pct} color={pct>70?T.qboTeal:pct>40?T.qboBlue:T.qboPurple} h={3}/></div><span style={{fontSize:11,color:T.muted,flexShrink:0}}>{pct}%</span></div>:<span style={{fontSize:11,color:T.faint,width:150,textAlign:"center"}}>Just assigned</span>}
                              <div style={{display:"flex",gap:6}}><Btn v="outline" sm onClick={function(){toast("Reminder sent");}}>Remind</Btn><Btn v="danger" sm onClick={function(){onRemoveAssignment(cls.id,a.id);}}>Remove</Btn></div>
                            </div>
                          );
                        })
                    )}
                  </div>
                )}
              </div>
            );
          })}
          <div onClick={function(){setCreateModal(true);}} style={{background:"transparent",border:"1.5px dashed #E2E9ED",borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",gap:8,padding:"16px 20px",cursor:"pointer"}} onMouseEnter={function(e){e.currentTarget.style.borderColor=T.midnight;}} onMouseLeave={function(e){e.currentTarget.style.borderColor="#E2E9ED";}}>
            <Icon name="plus" size={14} color={T.faint}/><span style={{fontSize:12,color:T.muted}}>Add New Class</span>
          </div>
        </div>
      </div>
    </>
  );
}

const ASSIST_PROMPTS=["What course should I start with for beginners?","Which students need intervention this week?","Build me a personal finance unit plan","How do I prep students for Certiport certification?","Show me progress across all my classes","Recommend content for an entrepreneurship elective"];

function buildReply(q){
  const l=q.toLowerCase();
  if(l.includes("beginner")||l.includes("start"))return{text:"For first-time financial literacy students, I would start with Importance of Financial Literacy. It builds foundational vocabulary before anything more complex.\n\nFollow up with Money Mindsets and Banking to round out the foundations.",action:{navLabel:"Assign Financial Literacy"},extra:"74% of educators start with this course."};
  if(l.includes("intervention")||l.includes("students need"))return{text:"Based on your class data, 3 students need attention this week:",students:[{name:"Marcus Thomas",cls:"Period 3",issue:"48% mastery — behind on Budgeting",status:"at-risk"},{name:"Leo Park",cls:"Accounting 101",issue:"Has not logged in for 5 days",status:"inactive"},{name:"Jamie Wu",cls:"Entrepreneurship",issue:"55% on last quiz",status:"needs-support"}],extra:"Want me to assign remediation content automatically?"};
  if(l.includes("unit plan"))return{text:"Here is a suggested 4-week Personal Finance unit:",plan:[{week:"Week 1",module:"Financial Literacy Foundations",time:"2 hrs",focus:"Foundations"},{week:"Week 2",module:"Banking — Intro to Banking",time:"2 hrs",focus:"Banking"},{week:"Week 3",module:"Budgeting Basics",time:"2 hrs",focus:"Budgeting"},{week:"Week 4",module:"TaxCaster Simulation",time:"1 hr",focus:"Taxes"}],extra:"Aligns with CEE National Standards."};
  if(l.includes("certiport")||l.includes("certification"))return{text:"To prepare students for Certiport QuickBooks Certification, assign the QuickBooks Online course:",action:{navLabel:"Assign QBO Full Course"},extra:"Students who complete all 3 levels pass the exam at 78% on first attempt."};
  if(l.includes("progress")||l.includes("classes"))return{text:"Here is a snapshot across your 3 active classes:",progress:[{cls:"Period 3 — Personal Finance",pct:68,trend:"+6% this week"},{cls:"Accounting 101",pct:82,trend:"+3% this week"},{cls:"Entrepreneurship Elective",pct:55,trend:"+8% this week"}]};
  return{text:"I can help you find the right content, plan a unit, track student progress, or prep for certifications.",progress:[{cls:"Period 3 — Personal Finance",pct:68,trend:"+6%"},{cls:"Accounting 101",pct:82,trend:"+3%"},{cls:"Entrepreneurship Elective",pct:55,trend:"+8%"}],extra:"What would you like to focus on?"};
}

function AssistMsg(props){
  const m=props.m, onAssigned=props.onAssigned, allClasses=props.allClasses;
  const ai=m.role==="ai";
  const [assignModal,setAssignModal]=useState(null);
  return(
    <div style={{display:"flex",flexDirection:"column",alignItems:ai?"flex-start":"flex-end",gap:6,maxWidth:"100%"}}>
      {assignModal&&<AssignModal onClose={function(){setAssignModal(null);}} onAssigned={onAssigned} allClasses={allClasses}/>}
      {ai&&<div style={{display:"flex",alignItems:"center",gap:7}}><div style={{width:24,height:24,borderRadius:6,background:T.midnight,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name="aiSparkles" size={12} color={T.kiwiBright}/></div><span style={{fontSize:10.5,color:T.faint,fontFamily:FONT}}>Intuit for Education AI</span></div>}
      <div style={{maxWidth:"86%",background:ai?"#fff":"#1B4F72",border:ai?"1px solid #E2E9ED":"none",borderRadius:ai?"3px 8px 8px 8px":"8px 3px 8px 8px",padding:"13px 17px",fontSize:13,lineHeight:1.7,color:ai?T.midnight:"#fff",fontFamily:FONT}}>
        <div style={{whiteSpace:"pre-line"}}>{m.text}</div>
        {m.students&&<div style={{marginTop:12,display:"flex",flexDirection:"column",gap:7}}>{m.students.map(function(s,i){const c=s.status==="at-risk"?T.error:T.warning;return <div key={i} style={{padding:"10px 12px",background:T.greyPale,borderRadius:6,border:"1px solid #E2E9ED",display:"flex",gap:10}}><div style={{width:6,height:6,borderRadius:"50%",background:c,marginTop:5,flexShrink:0}}/><div><div style={{fontSize:12,color:T.midnight,fontWeight:500}}>{s.name}</div><div style={{fontSize:11,color:T.muted}}>{s.cls}</div><div style={{fontSize:11,color:c,marginTop:2}}>{s.issue}</div></div></div>;})}  </div>}
        {m.plan&&<div style={{marginTop:12,border:"1px solid #E2E9ED",borderRadius:6,overflow:"hidden"}}><div style={{background:T.midnight,padding:"8px 12px"}}><Lbl sx={{color:"rgba(255,255,255,0.6)"}}>4-Week Unit Plan</Lbl></div>{m.plan.map(function(p,i){return <div key={i} style={{padding:"10px 12px",borderBottom:i<m.plan.length-1?"1px solid #E2E9ED":"none",display:"flex",gap:12,alignItems:"center",background:"#fff"}}><div style={{width:56,flexShrink:0}}><div style={{fontSize:10,color:T.blue}}>{p.week}</div><div style={{fontSize:9,color:T.faint}}>{p.time}</div></div><div style={{flex:1}}><div style={{fontSize:12,color:T.midnight}}>{p.module}</div><div style={{fontSize:10.5,color:T.muted}}>{p.focus}</div></div></div>;})}  </div>}
        {m.progress&&<div style={{marginTop:12,display:"flex",flexDirection:"column",gap:7}}>{m.progress.map(function(p,i){return <div key={i} style={{padding:"10px 12px",background:ai?T.greyPale:"rgba(255,255,255,0.06)",borderRadius:6}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}><span style={{fontSize:12,color:ai?T.midnight:"rgba(255,255,255,0.8)"}}>{p.cls}</span><span style={{fontSize:11,color:T.kiwiBright}}>{p.trend}</span></div><div style={{display:"flex",alignItems:"center",gap:8}}><div style={{flex:1}}><ProgressBar pct={p.pct} color={p.pct>75?T.qboTeal:p.pct>55?T.qboBlue:T.qboPurple} h={4}/></div><span style={{fontSize:11,color:ai?T.midnight:"rgba(255,255,255,0.7)",flexShrink:0}}>{p.pct}%</span></div></div>;})}  </div>}
        {m.action&&<div style={{marginTop:12}}><button style={{background:T.kiwiBright,color:T.midnight,border:"none",borderRadius:5,padding:"8px 16px",fontSize:12,cursor:"pointer",fontFamily:FONT,fontWeight:500}} onClick={function(){setAssignModal(true);}}>+ {m.action.navLabel}</button></div>}
        {m.extra&&<div style={{marginTop:10,fontSize:12,color:ai?T.muted:"rgba(255,255,255,0.5)",paddingTop:10,borderTop:"1px solid "+(ai?"#E2E9ED":"rgba(255,255,255,0.08)"),lineHeight:1.65}}>{m.extra}</div>}
      </div>
    </div>
  );
}

function Assist(props){
  const onAssigned=props.onAssigned, allClasses=props.allClasses;
  const [msgs,setMsgs]=useState([]);
  const [input,setInput]=useState("");
  const [busy,setBusy]=useState(false);
  const [started,setStarted]=useState(false);
  const [history,setHistory]=useState([]);
  const [activeConvo,setActiveConvo]=useState(null);
  const [historyOpen,setHistoryOpen]=useState(true);
  const bottomRef=useRef();
  useEffect(function(){if(bottomRef.current)bottomRef.current.scrollIntoView({behavior:"smooth"});},[msgs,busy]);

  const startNewChat=useCallback(function(){
    if(msgs.length>0){const fum=msgs.find(function(m){return m.role==="user";});const title=fum?fum.text.slice(0,42)+(fum.text.length>42?"...":""):"Untitled";setHistory(function(h){return [{id:Date.now(),title,msgs},...h];});}
    setMsgs([]);setInput("");setStarted(false);setActiveConvo(null);
  },[msgs]);

  const loadConvo=useCallback(function(item){
    if(msgs.length>0&&!activeConvo){const fum=msgs.find(function(m){return m.role==="user";});const title=fum?fum.text.slice(0,42)+(fum.text.length>42?"...":""):"Untitled";setHistory(function(h){return [{id:Date.now(),title,msgs},...h.filter(function(x){return x.id!==item.id;})];});}
    setMsgs(item.msgs);setStarted(true);setActiveConvo(item.id);setInput("");
  },[msgs,activeConvo]);

  const send=useCallback(async function(text){
    const q=text||input;if(!q.trim())return;
    setInput("");setStarted(true);setActiveConvo(null);
    setMsgs(function(m){return [...m,{role:"user",text:q}];});
    setBusy(true);
    await new Promise(function(r){setTimeout(r,900+Math.random()*500);});
    setMsgs(function(m){return [...m,{role:"ai",...buildReply(q)}];});
    setBusy(false);
  },[input]);

  function HistoryPanel(){
    return(
      <div style={{width:historyOpen?220:48,flexShrink:0,borderRight:"1px solid #E2E9ED",background:"#fff",display:"flex",flexDirection:"column",transition:"width .22s",overflow:"hidden",height:"100%"}}>
        <div style={{padding:"14px 10px 10px",display:"flex",alignItems:"center",justifyContent:historyOpen?"space-between":"center",gap:8,flexShrink:0}}>
          {historyOpen&&<span style={{fontSize:11,fontWeight:500,color:T.midnight,fontFamily:FONT}}>Chat History</span>}
          <button onClick={function(){setHistoryOpen(function(o){return !o;});}} style={{width:28,height:28,borderRadius:6,background:"rgba(57,58,61,0.04)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}} onMouseEnter={function(e){e.currentTarget.style.background="rgba(57,58,61,0.09)";}} onMouseLeave={function(e){e.currentTarget.style.background="rgba(57,58,61,0.04)";}}>
            <Icon name={historyOpen?"chevronLeft":"chevronRight"} size={11} color={T.muted}/>
          </button>
        </div>
        {historyOpen&&(
          <>
            <div style={{padding:"0 10px 10px",flexShrink:0}}>
              <button onClick={startNewChat} style={{width:"100%",display:"flex",alignItems:"center",gap:8,padding:"8px 10px",borderRadius:6,background:"transparent",border:"1.5px solid #E2E9ED",cursor:"pointer",fontFamily:FONT,fontSize:12,color:T.midnight,fontWeight:500}} onMouseEnter={function(e){e.currentTarget.style.background=T.greyPale;e.currentTarget.style.borderColor=T.midnight;}} onMouseLeave={function(e){e.currentTarget.style.background="transparent";e.currentTarget.style.borderColor="#E2E9ED";}}>
                <Icon name="plus" size={12} color={T.midnight}/> New Chat
              </button>
            </div>
            <div style={{flex:1,overflowY:"auto",padding:"0 10px"}}>
              {started&&msgs.length>0&&<div style={{marginBottom:4}}><div style={{fontSize:9.5,color:T.faint,letterSpacing:"1.2px",textTransform:"uppercase",fontFamily:FONT,padding:"4px 4px 6px"}}>Current</div><div style={{padding:"8px 10px",borderRadius:6,background:T.greyPale,border:"1px solid #E2E9ED",fontSize:11.5,color:T.midnight,fontFamily:FONT,lineHeight:1.5,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{(msgs.find(function(m){return m.role==="user";})||{text:"New conversation"}).text.slice(0,36)}...</div></div>}
              {history.length>0&&<div><div style={{fontSize:9.5,color:T.faint,letterSpacing:"1.2px",textTransform:"uppercase",fontFamily:FONT,padding:"8px 4px 6px"}}>Recent</div>{history.map(function(item){return <div key={item.id} onClick={function(){loadConvo(item);}} style={{padding:"8px 10px",borderRadius:6,fontSize:11.5,color:activeConvo===item.id?T.midnight:T.muted,fontFamily:FONT,lineHeight:1.5,cursor:"pointer",marginBottom:3,background:activeConvo===item.id?T.greyPale:"transparent",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}} onMouseEnter={function(e){if(activeConvo!==item.id)e.currentTarget.style.background=T.greyPale;}} onMouseLeave={function(e){if(activeConvo!==item.id)e.currentTarget.style.background="transparent";}}>{item.title}</div>;})}  </div>}
            </div>
          </>
        )}
      </div>
    );
  }

  if(!started)return(
    <div style={{display:"flex",height:"100%",overflow:"hidden"}}>
      <HistoryPanel/>
      <div style={{flex:1,overflowY:"auto",background:T.bg}}>
        <div style={{background:"#fff",padding:"48px 36px 44px",position:"relative",overflow:"hidden",borderBottom:"1px solid #E2E9ED"}}>
          <div style={{position:"absolute",top:-60,right:-40,width:500,height:400,background:"linear-gradient(120deg,#5BEF76 7%,#38E8F6 36%,#38E8F6 74%,#236CFF 100%)",opacity:0.12,filter:"blur(60px)",borderRadius:"50%"}}/>
          <div style={{position:"relative",maxWidth:560,margin:"0 auto",textAlign:"center"}}>
            <div style={{display:"inline-flex",alignItems:"center",gap:8,marginBottom:20,background:"rgba(0,37,74,0.04)",border:"1px solid #E2E9ED",borderRadius:100,padding:"6px 14px"}}><Icon name="aiSparkles" size={13} color={T.blue}/><span style={{color:T.muted,fontSize:11,letterSpacing:"1.6px",textTransform:"uppercase",fontFamily:FONT}}>Intuit Intelligence</span></div>
            <h1 style={{fontSize:30,fontWeight:400,color:T.midnight,fontFamily:FONT,letterSpacing:"-.5px",marginBottom:10}}>AI Assistant for Educators</h1>
            <p style={{color:T.muted,fontSize:13,lineHeight:1.65,fontFamily:FONT,maxWidth:380,margin:"0 auto",fontWeight:400}}>Find the right content, plan units, track students, and prep for certifications.</p>
          </div>
        </div>
        <div style={{padding:"32px 36px"}}>
          <div style={{textAlign:"center",marginBottom:14}}><Lbl>Try asking</Lbl></div>
          <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:8,marginBottom:32,maxWidth:580,margin:"0 auto 32px"}}>
            {ASSIST_PROMPTS.map(function(p,i){return <button key={i} onClick={function(){send(p);}} style={{background:"#fff",border:"1.5px solid #E2E9ED",borderRadius:100,padding:"8px 16px",fontSize:12,color:T.muted,cursor:"pointer",fontFamily:FONT}} onMouseEnter={function(e){e.currentTarget.style.borderColor=T.midnight;e.currentTarget.style.color=T.midnight;}} onMouseLeave={function(e){e.currentTarget.style.borderColor="#E2E9ED";e.currentTarget.style.color=T.muted;}}>{p}</button>;})}
          </div>
          <div style={{maxWidth:560,margin:"0 auto"}}>
            <AskInput value={input} onChange={function(e){setInput(e.target.value);}} onKeyDown={function(e){if(e.key==="Enter")send();}} onSubmit={function(){send();}} autoFocus size="lg"/>
            <p style={{fontSize:10,color:T.faint,textAlign:"center",marginTop:10,fontFamily:FONT}}>AI may make mistakes. Verify before assigning to students.</p>
          </div>
        </div>
      </div>
    </div>
  );

  return(
    <div style={{display:"flex",height:"100%",overflow:"hidden"}}>
      <HistoryPanel/>
      <div style={{flex:1,display:"flex",flexDirection:"column",minHeight:0,background:T.bg}}>
        <div style={{flex:1,overflowY:"auto",padding:"24px 36px",display:"flex",flexDirection:"column",gap:16,minHeight:0}}>
          {msgs.map(function(m,i){return <AssistMsg key={i} m={m} onAssigned={onAssigned} allClasses={allClasses}/>;  })}
          {busy&&<div style={{display:"flex",flexDirection:"column",gap:6}}><div style={{display:"flex",alignItems:"center",gap:7}}><div style={{width:24,height:24,borderRadius:6,background:T.midnight,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="aiSparkles" size={12} color={T.kiwiBright}/></div><span style={{fontSize:10.5,color:T.faint,fontFamily:FONT}}>Thinking…</span></div><div style={{background:"#fff",border:"1px solid #E2E9ED",borderRadius:"3px 8px 8px 8px",padding:"10px 14px",display:"inline-flex",gap:5,alignItems:"center",width:"fit-content"}}>{[0,1,2].map(function(i){return <span key={i} style={{display:"inline-block",width:6,height:6,borderRadius:"50%",background:T.faint,animation:"typeDot .9s "+(i*.22)+"s infinite"}}/>;})}</div></div>}
          <div ref={bottomRef}/>
        </div>
        <div style={{padding:"12px 36px 18px",borderTop:"1px solid #E2E9ED",flexShrink:0,background:"#fff"}}>
          <AskInput value={input} onChange={function(e){setInput(e.target.value);}} onKeyDown={function(e){if(e.key==="Enter")send();}} onSubmit={function(){send();}} size="sm"/>
          <div style={{display:"flex",gap:6,marginTop:8,flexWrap:"wrap"}}>
            {ASSIST_PROMPTS.slice(0,3).map(function(p,i){return <button key={i} onClick={function(){send(p);}} style={{background:"transparent",border:"1px solid #E2E9ED",borderRadius:4,padding:"4px 12px",fontSize:10.5,color:T.muted,cursor:"pointer",fontFamily:FONT}}>{p}</button>;})}
          </div>
        </div>
      </div>
    </div>
  );
}

function Progress(props){
  const classes=props.classes, assignments=props.assignments;
  const [panelStudent,setPanelStudent]=useState(null);
  const [activeMetric,setActiveMetric]=useState(null);
  const allAssignments=Object.values(assignments||{}).flat();
  const clsData=classes||INIT_CLASSES;
  const TOP_PERFORMERS=[
    {id:1,name:"Sarah Chen",cls:"Personal Finance",s:94,completed:8,total:12,mastery:94,status:"excelling"},
    {id:2,name:"David Kim",cls:"Accounting 101",s:91,completed:10,total:12,mastery:91,status:"excelling"},
    {id:3,name:"Priya Patel",cls:"Entrepreneurship",s:88,completed:9,total:12,mastery:88,status:"on-track"},
  ];
  const cardBase={background:"#fff",borderRadius:10,padding:"18px",border:"1px solid #E2E9ED"};
  return(
    <div style={{padding:"24px 28px",overflowY:"auto",height:"100%",background:T.bg}}>
      {panelStudent&&<StudentPanel student={panelStudent} clsName={panelStudent.cls} onClose={function(){setPanelStudent(null);}} onRemove={function(){setPanelStudent(null);}}/>}
      {activeMetric&&<MetricDrawer metric={activeMetric} onClose={function(){setActiveMetric(null);}}/>}
      <h2 style={{fontSize:14,fontWeight:500,color:T.midnight,marginBottom:22,fontFamily:FONT}}>Student Progress</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:16}}>
        <div style={cardBase}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
            <div><Lbl sx={{marginBottom:4}}>Class Avg Completion</Lbl><div style={{fontSize:28,fontWeight:400,color:T.qboTeal,fontFamily:FONT,letterSpacing:"-1px",lineHeight:1}}>68%</div></div>
            <span style={{fontSize:10.5,color:T.kiwi,background:T.kiwiPale,borderRadius:100,padding:"2px 8px",fontFamily:FONT,fontWeight:500}}>+6% week</span>
          </div>
          <Sparkline id="spark-prog"/>
          <div style={{marginTop:10,paddingTop:10,borderTop:"1px solid #E2E9ED",fontSize:12,color:T.muted,fontFamily:FONT,lineHeight:1.6}}>Average percentage of lessons completed across all active classes. <CalcLink metricKey="avgCompletion" onOpen={setActiveMetric}/></div>
        </div>
        <div style={cardBase}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
            <div><Lbl sx={{marginBottom:4}}>Students On Track</Lbl><div style={{fontSize:28,fontWeight:400,color:T.qboTeal,fontFamily:FONT,letterSpacing:"-1px",lineHeight:1}}>51</div></div>
            <span style={{fontSize:10.5,color:T.faint,background:T.greyPale,borderRadius:100,padding:"2px 8px",fontFamily:FONT,fontWeight:500}}>of 74 students</span>
          </div>
          <div style={{marginBottom:10}}><div style={{display:"flex",borderRadius:100,overflow:"hidden",height:10,gap:1}}><div style={{flex:51,background:T.qboTeal}}/><div style={{flex:16,background:T.qboPurple}}/><div style={{flex:7,background:T.qboMagenta}}/></div></div>
          <div style={{display:"flex",flexDirection:"column",gap:5}}>
            {[{c:T.qboTeal,l:"On track",v:51,pct:69},{c:T.qboPurple,l:"Needs support",v:16,pct:22},{c:T.qboMagenta,l:"At risk",v:7,pct:9}].map(function(s,i){return(<div key={i} style={{display:"flex",alignItems:"center",gap:8}}><span style={{width:8,height:8,borderRadius:"50%",background:s.c,flexShrink:0}}/><span style={{fontSize:11,color:T.muted,fontFamily:FONT,flex:1}}>{s.l}</span><span style={{fontSize:11,fontWeight:500,color:T.midnight,fontFamily:FONT}}>{s.v}</span><span style={{fontSize:10,color:T.faint,fontFamily:FONT,width:28,textAlign:"right"}}>{s.pct}%</span></div>);})}
          </div>
          <div style={{marginTop:10,paddingTop:10,borderTop:"1px solid #E2E9ED",fontSize:12,color:T.muted,fontFamily:FONT,lineHeight:1.6}}>Breakdown of students by current progress status. <CalcLink metricKey="onTrack" onOpen={setActiveMetric}/></div>
        </div>
        <div style={cardBase}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
            <div><Lbl sx={{marginBottom:4}}>Need Intervention</Lbl><div style={{fontSize:28,fontWeight:400,color:T.qboMagenta,fontFamily:FONT,letterSpacing:"-1px",lineHeight:1}}>7</div></div>
            <span style={{fontSize:10.5,color:T.error,background:"rgba(217,48,37,0.08)",borderRadius:100,padding:"2px 8px",fontFamily:FONT,fontWeight:500}}>3 urgent</span>
          </div>
          <div style={{marginBottom:10,fontSize:12,color:T.muted,fontFamily:FONT,lineHeight:1.6}}>Students below 40% completion or inactive 14+ days. <CalcLink metricKey="intervention" onOpen={setActiveMetric}/></div>
          <div style={{display:"flex",flexDirection:"column",gap:6}}>
            {[{id:10,n:"Marcus Thomas",issue:"48% mastery",cls:"Personal Finance",c:T.qboMagenta,name:"Marcus Thomas",mastery:48,completed:5,total:12,status:"at-risk"},{id:11,n:"Jamie Wu",issue:"55% quiz avg",cls:"Entrepreneurship",c:T.qboPurple,name:"Jamie Wu",mastery:55,completed:6,total:12,status:"needs-support"},{id:12,n:"Alex Rivera",issue:"5 days inactive",cls:"Accounting 101",c:T.qboPurple,name:"Alex Rivera",mastery:62,completed:7,total:12,status:"needs-support"}].map(function(s,i){
              return(
                <div key={i} onClick={function(){setPanelStudent({...s,cls:s.cls});}} style={{display:"flex",alignItems:"center",gap:8,padding:"7px 10px",borderRadius:6,background:T.greyPale,border:"1px solid #E2E9ED",cursor:"pointer"}} onMouseEnter={function(e){e.currentTarget.style.background=T.greyMid;}} onMouseLeave={function(e){e.currentTarget.style.background=T.greyPale;}}>
                  <div style={{width:6,height:6,borderRadius:"50%",background:s.c,flexShrink:0}}/>
                  <div style={{flex:1,minWidth:0}}><div style={{fontSize:11.5,fontWeight:500,color:T.midnight,fontFamily:FONT,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s.n}</div><div style={{fontSize:10,color:s.c,fontFamily:FONT}}>{s.issue} · {s.cls}</div></div>
                  <div style={{display:"flex",alignItems:"center",gap:5}}>
                    <button onClick={function(e){e.stopPropagation();toast("Intervention assigned");}} style={{background:T.midnight,border:"none",borderRadius:4,padding:"3px 10px",fontSize:10,color:"#fff",cursor:"pointer",fontFamily:FONT,flexShrink:0}}>Help</button>
                    <Icon name="chevronRight" size={11} color={T.faint}/>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
        <div style={cardBase}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}><Icon name="star" size={14} color={T.qboTeal}/><Lbl>Top Performers</Lbl></div>
          {TOP_PERFORMERS.map(function(s,i){
            return(
              <div key={i} onClick={function(){setPanelStudent(s);}} style={{display:"flex",gap:10,padding:"10px 8px",borderBottom:i<TOP_PERFORMERS.length-1?"1px solid #E2E9ED":"none",alignItems:"center",borderRadius:6,cursor:"pointer"}} onMouseEnter={function(e){e.currentTarget.style.background=T.greyPale;}} onMouseLeave={function(e){e.currentTarget.style.background="transparent";}}>
                <div style={{width:30,height:30,borderRadius:6,background:T.qboTeal+"14",display:"flex",alignItems:"center",justifyContent:"center",color:T.qboTeal,fontSize:11,flexShrink:0,fontFamily:FONT,fontWeight:600}}>{s.name.split(" ").map(function(n){return n[0];}).join("")}</div>
                <div style={{flex:1}}><div style={{fontSize:12.5,color:T.midnight,fontFamily:FONT,fontWeight:500}}>{s.name}</div><div style={{fontSize:11,color:T.muted,fontFamily:FONT}}>{s.cls}</div></div>
                <div style={{display:"flex",alignItems:"center",gap:6}}><span style={{fontSize:13,color:T.qboTeal,fontWeight:500,fontFamily:FONT}}>{s.s}%</span><Icon name="chevronRight" size={11} color={T.faint}/></div>
              </div>
            );
          })}
          <div style={{marginTop:10,paddingTop:10,borderTop:"1px solid #E2E9ED",fontSize:12,color:T.muted,fontFamily:FONT,lineHeight:1.6}}>Students ranked by overall mastery score. <CalcLink metricKey="topPerformers" onOpen={setActiveMetric}/></div>
        </div>
        <div style={cardBase}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:16}}><Icon name="progressBars" size={14} color={T.qboBlue}/><Lbl>Completion by Class</Lbl></div>
          <div style={{display:"flex",flexDirection:"column",gap:14}}>
            {clsData.map(function(cls,i){
              const bc=cls.progress>75?T.qboTeal:cls.progress>55?T.qboBlue:T.qboPurple;
              return(
                <div key={i}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}><span style={{fontSize:12,color:T.midnight,fontFamily:FONT,fontWeight:500,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"75%"}}>{cls.name}</span><span style={{fontSize:11,color:T.muted,fontFamily:FONT,flexShrink:0}}>{cls.progress}%</span></div>
                  <ProgressBar pct={cls.progress} color={bc} h={8}/>
                  <div style={{fontSize:10,color:T.faint,fontFamily:FONT,marginTop:3}}>{cls.grade} · {cls.students} students</div>
                </div>
              );
            })}
          </div>
          <div style={{marginTop:10,paddingTop:10,borderTop:"1px solid #E2E9ED",fontSize:12,color:T.muted,fontFamily:FONT,lineHeight:1.6}}>Percentage of assigned lessons completed per class. <CalcLink metricKey="completionByClass" onOpen={setActiveMetric}/></div>
        </div>
        <div style={cardBase}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}><Icon name="checkmark" size={14} color={T.qboBlue}/><Lbl>Assignment Status</Lbl></div>
          {allAssignments.length===0
            ?<div style={{fontSize:12,color:T.faint,fontFamily:FONT,textAlign:"center",padding:"20px 0"}}>No active assignments</div>
            :<div style={{display:"flex",flexDirection:"column",gap:12}}>
              {allAssignments.slice(0,5).map(function(a,i){
                const pct=a.total>0?Math.round(a.completed/a.total*100):0;
                return(
                  <div key={i}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}><span style={{fontSize:12,color:T.midnight,fontFamily:FONT,fontWeight:500,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"70%"}}>{a.course}</span><span style={{fontSize:10,color:T.faint,fontFamily:FONT,flexShrink:0}}>Due {a.due}</span></div>
                    <ProgressBar pct={pct} color={pct>70?T.qboTeal:pct>40?T.qboBlue:T.qboPurple} h={6}/>
                    <div style={{fontSize:10,color:T.faint,fontFamily:FONT,marginTop:3}}>{a.completed}/{a.total} students · {pct}%</div>
                  </div>
                );
              })}
              {allAssignments.length>5&&<div style={{fontSize:10,color:T.blue,fontFamily:FONT}}>+{allAssignments.length-5} more</div>}
            </div>
          }
          <div style={{marginTop:10,paddingTop:10,borderTop:"1px solid #E2E9ED",fontSize:12,color:T.muted,fontFamily:FONT,lineHeight:1.6}}>Students who completed each assignment out of total enrolled. <CalcLink metricKey="assignmentStatus" onOpen={setActiveMetric}/></div>
        </div>
      </div>
    </div>
  );
}

function Settings(props){
  const connectedList=props.connectedList||[], setConnectedList=props.setConnectedList||function(){};
  const [tab,setTab]=useState("integrations");
  const [connectingIntegration,setConnectingIntegration]=useState(null);
  const [confirmDisconnect,setConfirmDisconnect]=useState(null);
  const INTEGRATIONS=[
    {logo:<GoogleClassroomLogo size={40}/>,name:"Google Classroom",desc:"Sync rosters, assignments, and grades automatically",badge:"Recommended"},
    {logo:<CanvasLogo size={40}/>,name:"Canvas LMS",desc:"Full LMS integration — courses, grades, and messaging"},
    {logo:<CleverLogo size={40}/>,name:"Clever SSO",desc:"Single sign-on for all students"},
  ];
  return(
    <div style={{padding:"24px 28px",overflowY:"auto",height:"100%",background:T.bg}}>
      {connectingIntegration&&<LMSConnectModal integration={connectingIntegration} onClose={function(){setConnectingIntegration(null);}} onConnected={function(){setConnectedList(function(p){return [...p,connectingIntegration.name];});}}/>}
      <div style={{marginBottom:22}}><h2 style={{fontSize:14,fontWeight:500,color:T.midnight,fontFamily:FONT}}>Settings</h2><p style={{fontSize:12,color:T.muted,marginTop:3}}>Manage integrations, AI preferences, and account settings.</p></div>
      <div style={{display:"flex",gap:2,marginBottom:22,background:"#fff",padding:4,borderRadius:6,border:"1px solid #E2E9ED",width:"fit-content"}}>
        {["integrations","ai","notifications","account"].map(function(t){return <button key={t} onClick={function(){setTab(t);}} style={{padding:"7px 18px",borderRadius:5,fontSize:12,fontWeight:tab===t?500:400,background:tab===t?T.midnight:"transparent",color:tab===t?"#fff":T.muted,border:"none",cursor:"pointer",fontFamily:FONT,textTransform:"capitalize"}}>{t}</button>;})}
      </div>
      {tab==="integrations"&&(
        <div style={{background:"#fff",borderRadius:8,padding:"22px",border:"1px solid #E2E9ED"}}>
          <h3 style={{fontSize:14,fontWeight:500,color:T.midnight,marginBottom:4}}>LMS & Classroom Connections</h3>
          <p style={{fontSize:12,color:T.muted,marginBottom:18,lineHeight:1.65}}>Connect your LMS to sync rosters, auto-assign content, and track progress.</p>
          {INTEGRATIONS.map(function(ig,i){
            const connected=connectedList.includes(ig.name);
            return(
              <div key={i} style={{borderRadius:7,padding:"14px 16px",border:"1px solid "+(connected?T.kiwi+"44":"#E2E9ED"),marginBottom:8,background:connected?T.kiwiPale:"transparent"}}>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  {ig.logo}
                  <div style={{flex:1}}><div style={{fontWeight:500,fontSize:13,color:T.midnight,display:"flex",gap:8,alignItems:"center"}}>{ig.name}{ig.badge&&<Badge label={ig.badge} color={T.kiwi}/>}{connected&&<Badge label="Connected" color={T.kiwi} dot/>}</div><div style={{fontSize:11,color:T.muted,marginTop:2}}>{ig.desc}</div></div>
                  {connected
                    ?confirmDisconnect===ig.name
                      ?<div style={{display:"flex",flexDirection:"column",gap:6,alignItems:"flex-end",minWidth:200}}><div style={{fontSize:11.5,color:T.muted,textAlign:"right",lineHeight:1.5}}>Roster auto-sync will stop.</div><div style={{display:"flex",gap:6}}><button onClick={function(){setConnectedList(function(p){return p.filter(function(n){return n!==ig.name;});});setConfirmDisconnect(null);toast(ig.name+" disconnected","warning");}} style={{padding:"6px 14px",borderRadius:5,background:T.error,color:"#fff",border:"none",fontSize:12,cursor:"pointer",fontFamily:FONT,fontWeight:500}}>Yes, Disconnect</button><button onClick={function(){setConfirmDisconnect(null);}} style={{padding:"6px 14px",borderRadius:5,background:"transparent",color:T.muted,border:"1px solid #E2E9ED",fontSize:12,cursor:"pointer",fontFamily:FONT}}>Cancel</button></div></div>
                      :<Btn v="danger" sm onClick={function(){setConfirmDisconnect(ig.name);}}>Disconnect</Btn>
                    :<Btn v="dark" sm onClick={function(){setConnectingIntegration(ig);}}>Connect</Btn>
                  }
                </div>
              </div>
            );
          })}
        </div>
      )}
      {tab==="ai"&&(
        <div style={{background:"#fff",borderRadius:8,padding:"22px",border:"1px solid #E2E9ED"}}>
          <h3 style={{fontSize:14,fontWeight:500,color:T.midnight,marginBottom:16}}>AI Assistant Preferences</h3>
          {[{lbl:"Proactive recommendations",desc:"AI suggests content based on student progress",on:true},{lbl:"Auto-assign suggestions",desc:"Show assign buttons inside AI responses",on:true},{lbl:"Student risk alerts",desc:"Notify me when a student falls behind",on:true},{lbl:"Learning analytics",desc:"AI uses class data to improve recommendations",on:false}].map(function(n,i){
            return(
              <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"13px 0",borderBottom:"1px solid #E2E9ED"}}>
                <div><div style={{fontSize:13,color:T.midnight,marginBottom:2}}>{n.lbl}</div><div style={{fontSize:11.5,color:T.muted}}>{n.desc}</div></div>
                <div onClick={function(){toast("Saved");}} style={{width:38,height:21,borderRadius:100,background:n.on?T.kiwi:"#E2E9ED",cursor:"pointer",position:"relative",flexShrink:0}}><div style={{position:"absolute",top:2,left:n.on?18:2,width:17,height:17,borderRadius:"50%",background:"#fff",transition:"left .18s",boxShadow:"0 1px 4px rgba(0,0,0,0.15)"}}/></div>
              </div>
            );
          })}
        </div>
      )}
      {tab==="notifications"&&(
        <div style={{background:"#fff",borderRadius:8,padding:"22px",border:"1px solid #E2E9ED"}}>
          {[{lbl:"Student at-risk alerts",on:true},{lbl:"Assignment completion summaries",on:true},{lbl:"Certification milestone reached",on:true},{lbl:"Weekly class report",on:false}].map(function(n,i){
            return(
              <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"13px 0",borderBottom:"1px solid #E2E9ED"}}>
                <div style={{fontSize:13,color:T.midnight}}>{n.lbl}</div>
                <div onClick={function(){toast("Saved");}} style={{width:38,height:21,borderRadius:100,background:n.on?T.kiwi:"#E2E9ED",cursor:"pointer",position:"relative",flexShrink:0}}><div style={{position:"absolute",top:2,left:n.on?18:2,width:17,height:17,borderRadius:"50%",background:"#fff",transition:"left .18s",boxShadow:"0 1px 4px rgba(0,0,0,0.15)"}}/></div>
              </div>
            );
          })}
        </div>
      )}
      {tab==="account"&&(
        <div style={{background:"#fff",borderRadius:8,padding:"22px",border:"1px solid #E2E9ED"}}>
          <h3 style={{fontSize:14,fontWeight:500,color:T.midnight,marginBottom:18}}>Account & School</h3>
          <div style={{display:"flex",flexDirection:"column",gap:14}}>
            <div><Lbl sx={{marginBottom:6}}>Full Name</Lbl><input defaultValue="Ms. Maria Rivera" style={{width:"100%",maxWidth:360,background:"#fff",border:"1.5px solid #E2E9ED",borderRadius:5,color:T.midnight,padding:"9px 12px",fontSize:13,fontFamily:FONT,outline:"none"}}/></div>
            <div><Lbl sx={{marginBottom:6}}>School Name</Lbl><input defaultValue="Riverside High School" style={{width:"100%",maxWidth:360,background:"#fff",border:"1.5px solid #E2E9ED",borderRadius:5,color:T.midnight,padding:"9px 12px",fontSize:13,fontFamily:FONT,outline:"none"}}/></div>
            <Btn v="dark" sx={{maxWidth:160,borderRadius:5}} onClick={function(){toast("Account saved");}}>Save Changes</Btn>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App(){
  const [screen,setScreen]=useState("home");
  const [col,setCol]=useState(false);
  const [selectedCourse,setSelectedCourse]=useState(null);
  const [classes,setClasses]=useState(INIT_CLASSES);
  const [assignments,setAssignments]=useState(INIT_ASSIGNMENTS);
  const [connectedList,setConnectedList]=useState(["Canvas LMS"]);
  const [savedIds,setSavedIds]=useState(["financial-literacy","taxcaster","budgeting"]);

  const handleToggleSave=useCallback(function(courseId){
    setSavedIds(function(prev){
      const isSaved=prev.includes(courseId);
      toast(isSaved?"Removed from saved":"Saved to library",isSaved?"warning":"success");
      return isSaved?prev.filter(function(id){return id!==courseId;}):[...prev,courseId];
    });
  },[]);

  const handleAssigned=useCallback(function(classIds,newAssignment){
    setAssignments(function(prev){
      const next={...prev};
      classIds.forEach(function(cid){
        const cls=classes.find(function(c){return c.id===cid;});
        const entry={...newAssignment,id:Date.now()+Math.random(),total:(cls&&cls.students)||0,completed:0};
        next[cid]=[...(next[cid]||[]),entry];
      });
      return next;
    });
  },[classes]);

  const handleRemoveAssignment=useCallback(function(classId,assignmentId){
    setAssignments(function(prev){return {...prev,[classId]:(prev[classId]||[]).filter(function(a){return a.id!==assignmentId;})};});
    toast("Assignment removed","warning");
  },[]);

  const handleClassCreated=useCallback(function(newClass){
    setClasses(function(prev){return [...prev,newClass];});
    setAssignments(function(prev){return {...prev,[newClass.id]:[]};});
  },[]);

  const css="@keyframes typeDot{0%,100%{transform:translateY(0);opacity:.3}50%{transform:translateY(-4px);opacity:1}}@keyframes slideInPanel{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}@keyframes spin{to{transform:rotate(360deg)}}*{box-sizing:border-box;margin:0;padding:0}::-webkit-scrollbar{width:4px;height:4px}::-webkit-scrollbar-thumb{background:rgba(0,37,74,0.12);border-radius:4px}input,select,button{font-family:'AvenirNext forINTUIT','Avenir Next',-apple-system,'Helvetica Neue',sans-serif}.app-shell{display:flex;flex-direction:column;height:100vh;background:#0C1F3F;overflow:hidden;zoom:1.1}.corner-bridge{height:24px;flex-shrink:0;background:#0C1F3F;position:relative}.corner-bridge::after{content:'';position:absolute;inset:0;background:#fff;border-radius:20px 20px 0 0}.content-card{flex:1;min-height:0;display:flex;overflow:hidden;background:#fff}";

  const SCREENS={home:Home,catalog:Catalog,saved:Saved,classes:Classes,assist:Assist,progress:Progress,settings:Settings};
  const Screen=SCREENS[screen]||Home;
  const screenProps=
    screen==="home"?{setScreen,setSelectedCourse,onAssigned:handleAssigned,allClasses:classes,assignments,savedIds,onToggleSave:handleToggleSave}:
    screen==="catalog"?{selectedCourse,setSelectedCourse,onAssigned:handleAssigned,allClasses:classes,savedIds,onToggleSave:handleToggleSave}:
    screen==="saved"?{savedIds,onToggleSave:handleToggleSave,onAssigned:handleAssigned,allClasses:classes,setScreen,setSelectedCourse}:
    screen==="classes"?{classes,setClasses,assignments,onAssigned:handleAssigned,onRemoveAssignment:handleRemoveAssignment,onClassCreated:handleClassCreated,connectedList}:
    screen==="assist"?{onAssigned:handleAssigned,allClasses:classes}:
    screen==="progress"?{classes,assignments}:
    screen==="settings"?{connectedList,setConnectedList}:
    {setScreen};

  return(
    <ToastProvider>
      <style>{css}</style>
      <div className="app-shell">
        <TopBar setScreen={setScreen}/>
        <div className="corner-bridge"/>
        <div className="content-card">
          <Sidebar active={screen} setActive={function(s){setScreen(s);if(s!=="catalog")setSelectedCourse(null);}} col={col} setCol={setCol}/>
          <div style={{flex:1,overflow:"hidden",minWidth:0,background:T.bg}}>
            <Screen key={screen} {...screenProps}/>
          </div>
        </div>
      </div>
    </ToastProvider>
  );
}