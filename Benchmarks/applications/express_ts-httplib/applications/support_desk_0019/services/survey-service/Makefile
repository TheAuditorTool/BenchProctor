CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2 -I/usr/include/postgresql
LDLIBS  = -lpq -lsqlite3 -lxml2 -pthread
SOURCES = app_db.cpp collect_checkpoint.cpp collect_config.cpp compact_policy.cpp enrich_survey.cpp publish_receipt.cpp server_main.cpp survey_send.cpp verify_profile.cpp
TARGET  = survey_send

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
