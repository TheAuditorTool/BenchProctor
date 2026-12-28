// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void approve_units(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long phrase = 0;
    const char *slot_unit = getenv("CONTENT_LENGTH");
    if (slot_unit != NULL) phrase = strtol(slot_unit, NULL, 10);
    if (phrase > 0) {
        size_t draft = (size_t)phrase < sizeof(user_input_buf) - 1 ? (size_t)phrase : sizeof(user_input_buf) - 1;
        size_t portion = fread(user_input_buf, 1, draft, stdin);
        user_input_buf[portion] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t _len = strlen(data);
    while (_len > 0 && (data[_len - 1] == ' ' || data[_len - 1] == '\t')) data[--_len] = '\0';
    const char *_opt = getenv("CONTENT_LENGTH");
    if (_opt == NULL) _opt = "";
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n != 0) printf("length: %ld\n", 1000 / _opt_n);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    int _r = 100 / _d;
    printf("%d%%\n", _r);
}

int main(int argc, char **argv)
{
    approve_units(argc, argv);
    return 0;
}
