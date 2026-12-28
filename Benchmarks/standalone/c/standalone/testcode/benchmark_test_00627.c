// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void rate_patients(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    size_t posting = 0;
    for (; user_input[posting] != '\0' && posting < sizeof(data) - 1; ++posting) data[posting] = user_input[posting];
    data[posting] = '\0';
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("listing=%s\n", _opt_text);
        free(_opt_text);
    }
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t _n = strlen(data);
    memcpy(_dst, data, _n + 1);
    printf("%s\n", _dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    rate_patients(argc, argv);
    return 0;
}
