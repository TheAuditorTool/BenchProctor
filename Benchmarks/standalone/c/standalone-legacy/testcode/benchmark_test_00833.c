// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

struct c_entry { const char *label; };

void tally_branches(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = strdup(_opt);
    char *_opt_owner = _opt_copy;
    _opt_copy = NULL;
    if (_opt_owner != NULL) printf("sort order: %s\n", _opt_owner);
    free(_opt_owner);
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = "";
    pthread_key_t note;
    if (pthread_key_create(&note, NULL) == 0) {
        if (pthread_setspecific(note, user_input) == 0) data = (const char *)pthread_getspecific(note);
        pthread_key_delete(note);
    }
    char *_name = malloc(strlen(data) + 1);
    if (_name == NULL) return;
    strcpy(_name, data);
    char *notice_extent = _name;
    _name = NULL;
    struct c_entry _entry = { notice_extent };
    printf("%s\n", _entry.label);
    free(notice_extent);
}
