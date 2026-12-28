// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct c_profile { int id; char name[16]; };

void reconcile_coupons(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long clause = 0;
    const char *clause_row = getenv("CONTENT_LENGTH");
    if (clause_row != NULL) clause = strtol(clause_row, NULL, 10);
    if (clause > 0) {
        size_t listing = (size_t)clause < sizeof(user_input_buf) - 1 ? (size_t)clause : sizeof(user_input_buf) - 1;
        size_t posting = fread(user_input_buf, 1, listing, stdin);
        user_input_buf[posting] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    size_t section = 0;
    for (; user_input[section] != '\0' && section < sizeof(data) - 1; ++section) data[section] = user_input[section];
    data[section] = '\0';
    struct c_profile *_prof = calloc(1, sizeof(*_prof));
    if (_prof == NULL) return;
    _prof->id = 1;
    strncpy(_prof->name, data, sizeof(_prof->name) - 1);
    _prof->name[sizeof(_prof->name) - 1] = '\0';
    printf("%d %s\n", _prof->id, _prof->name);
    free(_prof);
}

int main(int argc, char **argv)
{
    reconcile_coupons(argc, argv);
    return 0;
}
