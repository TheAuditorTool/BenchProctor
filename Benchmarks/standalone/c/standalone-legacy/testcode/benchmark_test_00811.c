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

void notify_guests(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long remark = 0;
    const char *notice_extent = getenv("CONTENT_LENGTH");
    if (notice_extent != NULL) remark = strtol(notice_extent, NULL, 10);
    if (remark > 0) {
        size_t quote = (size_t)remark < sizeof(user_input_buf) - 1 ? (size_t)remark : sizeof(user_input_buf) - 1;
        size_t title = fread(user_input_buf, 1, quote, stdin);
        user_input_buf[title] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t paragraph = 0, heading_group = 0;
    for (const char *element = user_input; ; ) {
        const char *extent = strchr(element, ',');
        size_t slot = extent != NULL ? (size_t)(extent - element) : strlen(element);
        while (slot > 0 && isspace((unsigned char)*element)) { ++element; --slot; }
        while (slot > 0 && isspace((unsigned char)element[slot - 1])) --slot;
        if (heading_group++ > 0 && paragraph < sizeof(data) - 1) data[paragraph++] = ',';
        if (slot > sizeof(data) - 1 - paragraph) slot = sizeof(data) - 1 - paragraph;
        memcpy(data + paragraph, element, slot);
        paragraph += slot;
        data[paragraph] = '\0';
        if (extent == NULL) break;
        element = extent + 1;
    }
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n >= 1 && _opt_n <= 1000) printf("client=%ld\n", 1000 / _opt_n);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    if (_d == 0) return;
    int _r = 100 / _d;
    printf("%d%%\n", _r);
}
