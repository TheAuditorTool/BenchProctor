// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reconcile_bookings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    size_t _opt_n = (size_t)strtoul(_opt, NULL, 10);
    if (_opt_n > sizeof(_opt_codes)) _opt_n = sizeof(_opt_codes);
    fwrite(_opt_codes, 1, _opt_n, stdout);
    putchar('\n');
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long clause = 0;
    const char *fragment_unit = getenv("CONTENT_LENGTH");
    if (fragment_unit != NULL) clause = strtol(fragment_unit, NULL, 10);
    if (clause > 0) {
        size_t draft = (size_t)clause < sizeof(user_input_buf) - 1 ? (size_t)clause : sizeof(user_input_buf) - 1;
        size_t part = fread(user_input_buf, 1, draft, stdin);
        user_input_buf[part] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char _buf[16] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    printf("%.*s\n", (int)_span, _buf);
}

int main(int argc, char **argv)
{
    reconcile_bookings(argc, argv);
    return 0;
}
