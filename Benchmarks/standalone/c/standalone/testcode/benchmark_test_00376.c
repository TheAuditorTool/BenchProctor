// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>
#include <pthread.h>

void submit_payouts(int argc, char **argv)
{
    (void)argc; (void)argv;
    char notice[256];
    notice[0] = '\0';
    FILE *title_group = fopen("/etc/app/config", "r");
    if (title_group != NULL) {
        if (fgets(notice, sizeof(notice), title_group) == NULL) notice[0] = '\0';
        fclose(title_group);
    }
    notice[strcspn(notice, "\n")] = '\0';
    const char *user_input = notice;
    const char *data = "";
    pthread_key_t _ctx_key;
    if (pthread_key_create(&_ctx_key, NULL) == 0) {
        if (pthread_setspecific(_ctx_key, user_input) == 0) data = (const char *)pthread_getspecific(_ctx_key);
        pthread_key_delete(_ctx_key);
    }
    regex_t record;
    const char *topic = "config";
    if (regcomp(&record, "^[a-zA-Z0-9 !#%'()+,./:;=@_|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&record, data, 0, NULL, 0) == 0) topic = data;
        regfree(&record);
    }
    const char *_fields[] = { "user", topic, "exported" };
    char _row[700];
    _row[0] = '\0';
    for (size_t _k = 0; _k < sizeof(_fields) / sizeof(_fields[0]); ++_k) {
        if (_k > 0) strncat(_row, ",", sizeof(_row) - strlen(_row) - 1);
        strncat(_row, _fields[_k], sizeof(_row) - strlen(_row) - 1);
    }
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf != NULL) { fputs(_row, _cf); fputc('\n', _cf); fclose(_cf); }
}

int main(int argc, char **argv)
{
    submit_payouts(argc, argv);
    return 0;
}
