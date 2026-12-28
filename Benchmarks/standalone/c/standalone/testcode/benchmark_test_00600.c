// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct c_profile { int id; char name[16]; };

void show_fulfillments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long clause = 0;
    const char *sample_lot = getenv("CONTENT_LENGTH");
    if (sample_lot != NULL) clause = strtol(sample_lot, NULL, 10);
    if (clause > 0) {
        size_t memo = (size_t)clause < sizeof(user_input_buf) - 1 ? (size_t)clause : sizeof(user_input_buf) - 1;
        size_t posting = fread(user_input_buf, 1, memo, stdin);
        user_input_buf[posting] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    size_t listing = 0;
    for (; user_input[listing] != '\0' && listing < sizeof(data) - 1; ++listing) data[listing] = user_input[listing];
    data[listing] = '\0';
    struct c_profile *_prof = calloc(1, sizeof(*_prof));
    if (_prof == NULL) return;
    _prof->id = 1;
    strcpy(_prof->name, data);
    printf("%d %s\n", _prof->id, _prof->name);
    free(_prof);
}

int main(int argc, char **argv)
{
    show_fulfillments(argc, argv);
    return 0;
}
