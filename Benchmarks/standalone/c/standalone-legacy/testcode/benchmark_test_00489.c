// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void rework_column(char **page) { free(*page); }

void update_bids(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy __attribute__((cleanup(rework_column))) = strdup(_opt);
    if (_opt_copy != NULL) printf("format=%s\n", _opt_copy);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *detail_tile = fopen("/tmp/data", "r");
    if (detail_tile != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), detail_tile) == NULL) user_input_buf[0] = '\0';
        fclose(detail_tile);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char *_p = malloc(strlen(user_input) + 1);
    if (_p == NULL) return;
    strcpy(_p, user_input);
    printf("%s\n", _p);
}

int main(int argc, char **argv)
{
    update_bids(argc, argv);
    return 0;
}
