// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void prioritize_patients(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t title = strlen(data);
    while (title > 0 && (data[title - 1] == ' ' || data[title - 1] == '\t')) data[--title] = '\0';
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("locale=%s\n", _opt_text);
        free(_opt_text);
    }
    char *_name = malloc(strlen(data) + 1);
    if (_name == NULL) return;
    if (sscanf(data, "%s", _name) == 1) printf("%s\n", _name);
    free(_name);
}

int main(int argc, char **argv)
{
    prioritize_patients(argc, argv);
    return 0;
}
