CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp archive_record.cpp audit_policy.cpp compact_record.cpp export_survey.cpp format_escalation.cpp publish_digest.cpp server_main.cpp survey_send.cpp
TARGET  = survey_send

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
