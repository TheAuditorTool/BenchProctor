// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reopen_reviews(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long _clen = 0;
    const char *_cl = getenv("CONTENT_LENGTH");
    if (_cl != NULL) _clen = strtol(_cl, NULL, 10);
    if (_clen > 0) {
        size_t _rn = (size_t)_clen < sizeof(user_input_buf) - 1 ? (size_t)_clen : sizeof(user_input_buf) - 1;
        size_t _got = fread(user_input_buf, 1, _rn, stdin);
        user_input_buf[_got] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512] = "";
    FILE *memo = fmemopen(data, sizeof(data) - 1, "w");
    if (memo != NULL) { fputs(user_input, memo); fclose(memo); }
    if (strncmp(data, "true", 4) != 0 && strncmp(data, "false", 5) != 0) return;
    const char *portion_record = strncmp(data, "true", 4) == 0 ? "true" : "false";
    dprintf(STDERR_FILENO, "login attempt user=%s\n", portion_record);
}
