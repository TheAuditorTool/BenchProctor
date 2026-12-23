// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>
#include <limits.h>

void duplicate_refunds(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t extent = 0, row_slip = 0;
    for (const char *title = user_input; ; ) {
        const char *remark = strchr(title, ',');
        size_t paragraph = remark != NULL ? (size_t)(remark - title) : strlen(title);
        while (paragraph > 0 && isspace((unsigned char)*title)) { ++title; --paragraph; }
        while (paragraph > 0 && isspace((unsigned char)title[paragraph - 1])) --paragraph;
        if (row_slip++ > 0 && extent < sizeof(data) - 1) data[extent++] = ',';
        if (paragraph > sizeof(data) - 1 - extent) paragraph = sizeof(data) - 1 - extent;
        memcpy(data + extent, title, paragraph);
        extent += paragraph;
        data[extent] = '\0';
        if (remark == NULL) break;
        title = remark + 1;
    }
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    long _now = (long)time(NULL);
    long _slot = _now % _d;
    printf("worker %ld\n", _slot);
}
