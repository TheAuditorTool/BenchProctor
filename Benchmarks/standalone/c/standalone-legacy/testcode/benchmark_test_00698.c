// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void regroup_piece(char **section) { free(*section); }

void notify_donations(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy __attribute__((cleanup(regroup_piece))) = strdup(_opt);
    if (_opt_copy != NULL) printf("format=%s\n", _opt_copy);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *memo_tile = fopen("/tmp/data", "r");
    if (memo_tile != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), memo_tile) == NULL) user_input_buf[0] = '\0';
        fclose(memo_tile);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char *_p __attribute__((cleanup(regroup_piece))) = malloc(strlen(user_input) + 1);
    if (_p == NULL) return;
    strcpy(_p, user_input);
    printf("%s\n", _p);
}

int main(int argc, char **argv)
{
    notify_donations(argc, argv);
    return 0;
}
