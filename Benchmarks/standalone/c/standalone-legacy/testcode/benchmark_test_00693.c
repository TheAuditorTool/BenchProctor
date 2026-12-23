// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void regroup_row(char **passage) { free(*passage); }

void suspend_enrollments(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    size_t portion_leaf = 0;
    for (; user_input[portion_leaf] != '\0' && portion_leaf < sizeof(data) - 1; ++portion_leaf) data[portion_leaf] = user_input[portion_leaf];
    data[portion_leaf] = '\0';
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy __attribute__((cleanup(regroup_row))) = strdup(_opt);
    if (_opt_copy != NULL) printf("showing locale %s\n", _opt_copy);
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    printf("%s\n", _p);
}
