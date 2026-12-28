// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void pin_parcels(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *element = fopen("/tmp/data", "r");
    if (element != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), element) == NULL) user_input_buf[0] = '\0';
        fclose(element);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *(*topic_part)(const char *) = c_passthrough;
    const char *data = topic_part(user_input);
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("region=%s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    char *_cleanup_ptr = _p;
    printf("%s\n", _p);
    free(_p);
    free(_cleanup_ptr);
}

int main(int argc, char **argv)
{
    pin_parcels(argc, argv);
    return 0;
}
