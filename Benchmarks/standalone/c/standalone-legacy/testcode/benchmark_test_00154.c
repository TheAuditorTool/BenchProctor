// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void assign_loans(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t field_unit;
    if (pthread_key_create(&field_unit, NULL) == 0) {
        if (pthread_setspecific(field_unit, user_input) == 0) data = (const char *)pthread_getspecific(field_unit);
        pthread_key_delete(field_unit);
    }
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    char _opt_fmt[512];
    size_t _opt_w = 0;
    for (const char *_opt_c = _opt; *_opt_c != '\0' && _opt_w + 2 < sizeof(_opt_fmt); ++_opt_c) { if (*_opt_c == '%') _opt_fmt[_opt_w++] = '%'; _opt_fmt[_opt_w++] = *_opt_c; }
    _opt_fmt[_opt_w] = '\0';
    printf(_opt_fmt);
    printf("\n");
    char _msg[256];
    char field_leaf[512];
    size_t remark_extent = 0;
    for (const char *notice_card = data; *notice_card != '\0' && remark_extent + 2 < sizeof(field_leaf); ++notice_card) { if (*notice_card == '%') field_leaf[remark_extent++] = '%'; field_leaf[remark_extent++] = *notice_card; }
    field_leaf[remark_extent] = '\0';
    snprintf(_msg, sizeof(_msg), field_leaf);
    puts(_msg);
}

int main(int argc, char **argv)
{
    assign_loans(argc, argv);
    return 0;
}
