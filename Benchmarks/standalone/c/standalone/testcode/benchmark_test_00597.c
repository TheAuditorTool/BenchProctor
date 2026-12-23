// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void extend_prices(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = "";
    pthread_key_t notice;
    if (pthread_key_create(&notice, NULL) == 0) {
        if (pthread_setspecific(notice, user_input) == 0) data = (const char *)pthread_getspecific(notice);
        pthread_key_delete(notice);
    }
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("locale: %s\n", _opt_copy);
    free(_opt_copy);
    size_t _cap = (size_t)strtoul(data, NULL, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = malloc(16);
    if (_buf == NULL) return;
    strcpy(_buf, "record");
    char *element_entry = realloc(_buf, _cap);
    if (element_entry == NULL) goto memo;
    _buf = element_entry;
    printf("%s %zu\n", _buf, _cap);
    memo:
    free(_buf);
}
