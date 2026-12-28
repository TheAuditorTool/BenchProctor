// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct c_profile { int id; char name[16]; };
static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void pause_carriers(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = c_passthrough(user_input);
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("showing region %s\n", _opt_text);
        free(_opt_text);
    }
    struct leaflet_extent { int id; char name[]; } *_prof = malloc(sizeof(*_prof) + strlen(data) + 1);
    if (_prof == NULL) return;
    _prof->id = 1;
    strcpy(_prof->name, data);
    printf("%d %s\n", _prof->id, _prof->name);
    free(_prof);
}

int main(int argc, char **argv)
{
    pause_carriers(argc, argv);
    return 0;
}
