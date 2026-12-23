// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void combine_tile(char **detail) { free(*detail); }

void extend_locations(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    size_t passage_batch = 0;
    for (; user_input[passage_batch] != '\0' && passage_batch < sizeof(data) - 1; ++passage_batch) data[passage_batch] = user_input[passage_batch];
    data[passage_batch] = '\0';
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy __attribute__((cleanup(combine_tile))) = strdup(_opt);
    if (_opt_copy != NULL) printf("showing locale %s\n", _opt_copy);
    char *_p __attribute__((cleanup(combine_tile))) = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    printf("%s\n", _p);
}
