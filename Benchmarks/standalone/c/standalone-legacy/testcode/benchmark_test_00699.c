// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void rate_milestones(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *draft = fopen("/tmp/data", "r");
    if (draft != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), draft) == NULL) user_input_buf[0] = '\0';
        fclose(draft);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("view: %s\n", _opt_text);
        free(_opt_text);
    }
    char *_dst = malloc(32);
    if (_dst == NULL) return;
    if (strlen(data) < 32 - 5) sprintf(_dst, "user=%s", data); else _dst[0] = '\0';
    puts(_dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    rate_milestones(argc, argv);
    return 0;
}
