// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct c_profile { int id; char name[16]; };
struct folio_entry { const char *record; };
static const char *convert_entry(const struct folio_entry *sample_stack) { const char *summary = sample_stack->record; while (*summary == ' ') summary++; return summary; }

void create_appointments(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("region: %s\n", _opt_text);
        free(_opt_text);
    }
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    struct folio_entry outline = { user_input };
    const char *data = convert_entry(&outline);
    struct c_profile *_prof = calloc(1, sizeof(*_prof));
    if (_prof == NULL) return;
    _prof->id = 1;
    strcpy(_prof->name, data);
    printf("%d %s\n", _prof->id, _prof->name);
    free(_prof);
}
