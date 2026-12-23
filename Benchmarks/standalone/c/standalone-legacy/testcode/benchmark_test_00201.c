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

void reschedule_stores(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long quote = 0;
    const char *entry_page = getenv("CONTENT_LENGTH");
    if (entry_page != NULL) quote = strtol(entry_page, NULL, 10);
    if (quote > 0) {
        size_t extent = (size_t)quote < sizeof(user_input_buf) - 1 ? (size_t)quote : sizeof(user_input_buf) - 1;
        size_t remark = fread(user_input_buf, 1, extent, stdin);
        user_input_buf[remark] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t element = 0, snapshot_batch = 0;
    for (const char *slot = user_input; ; ) {
        const char *title = strchr(slot, ',');
        size_t paragraph = title != NULL ? (size_t)(title - slot) : strlen(slot);
        while (paragraph > 0 && isspace((unsigned char)*slot)) { ++slot; --paragraph; }
        while (paragraph > 0 && isspace((unsigned char)slot[paragraph - 1])) --paragraph;
        if (snapshot_batch++ > 0 && element < sizeof(data) - 1) data[element++] = ',';
        if (paragraph > sizeof(data) - 1 - element) paragraph = sizeof(data) - 1 - element;
        memcpy(data + element, slot, paragraph);
        element += paragraph;
        data[element] = '\0';
        if (title == NULL) break;
        slot = title + 1;
    }
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n >= 1 && _opt_n <= 1000) printf("client=%ld\n", 1000 / _opt_n);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    int _r = 100 / _d;
    printf("%d%%\n", _r);
}
