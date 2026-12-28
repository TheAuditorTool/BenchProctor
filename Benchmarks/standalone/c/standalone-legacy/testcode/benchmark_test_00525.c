// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void resume_units(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *sample = fopen("/tmp/data", "r");
    if (sample != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), sample) == NULL) user_input_buf[0] = '\0';
        fclose(sample);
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
    sprintf(_dst, "user=%s", data);
    puts(_dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    resume_units(argc, argv);
    return 0;
}
