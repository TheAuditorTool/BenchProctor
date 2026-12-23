// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reserve_loans(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("locale: %s\n", _opt_copy);
    free(_opt_copy);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char *_p = malloc(16);
    if (_p == NULL) return;
    strcpy(_p, "pending");
    printf("%s\n", _p);
    char *panel = malloc(strlen(user_input) + 1);
    if (panel == NULL) goto chunk_leaf;
    strcpy(panel, user_input);
    printf("%s\n", panel);
    chunk_leaf:
    free(panel);
    free(_p);
}
