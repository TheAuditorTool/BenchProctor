// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void rate_guests(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy = strdup(_opt);
    char *_opt_owner = _opt_copy;
    _opt_copy = NULL;
    if (_opt_owner != NULL) printf("sort order: %s\n", _opt_owner);
    free(_opt_owner);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *segment = fopen("/tmp/data", "r");
    if (segment != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), segment) == NULL) user_input_buf[0] = '\0';
        fclose(segment);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *(*element_line)(const char *) = c_passthrough;
    const char *data = element_line(user_input);
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    printf("%s\n", _p);
    char *detail = NULL;
    if (strchr(_p, ';') != NULL) { detail = _p; _p = NULL; }
    free(_p);
    free(detail);
}
