// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void notify_dispatches(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t panel = strlen(data);
    while (panel > 0 && (data[panel - 1] == ' ' || data[panel - 1] == '\t')) data[--panel] = '\0';
    char _buf[16] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    if (_span > sizeof(_buf)) _span = sizeof(_buf);
    const char *_eol = memchr(_buf, '\n', _span);
    printf("%s\n", _eol != NULL ? "line" : "fragment");
}
