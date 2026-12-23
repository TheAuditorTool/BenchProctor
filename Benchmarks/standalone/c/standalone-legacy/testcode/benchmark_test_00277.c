// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void reshape_row(char **passage) { free(*passage); }

void transfer_branches(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy __attribute__((cleanup(reshape_row))) = strdup(_opt);
    if (_opt_copy != NULL) printf("showing sort order %s\n", _opt_copy);
    char *_p = malloc(strlen(user_input) + 1);
    if (_p == NULL) return;
    strcpy(_p, user_input);
    if (strchr(_p, ';') != NULL) goto chunk_field;
    printf("%s\n", _p);
    chunk_field:
    free(_p);
}
