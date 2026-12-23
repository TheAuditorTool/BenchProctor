// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }
#define FREE_AND_NULL(_ptr) do { free(_ptr); (_ptr) = NULL; } while (0)

void publish_itineraries(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("region=%s\n", _opt_copy);
    FREE_AND_NULL(_opt_copy);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *fragment = fopen("/tmp/data", "r");
    if (fragment != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), fragment) == NULL) user_input_buf[0] = '\0';
        fclose(fragment);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = c_passthrough(user_input);
    size_t _size = strlen(data) + 1;
    char *_p = malloc(_size);
    if (_p == NULL) return;
    memcpy(_p, data, _size);
    size_t _keep = strcspn(_p, ";");
    char *subject_group = realloc(_p, _keep);
    if (subject_group == NULL) { free(_p); return; }
    fwrite(subject_group, 1, _keep, stdout);
    putchar('\n');
    free(subject_group);
}
