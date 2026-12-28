CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = annotate_message.cpp app_db.cpp archive_schedule.cpp audit_digest.cpp compact_profile.cpp compact_record.cpp compact_summary.cpp delivery_dispatch.cpp render_record.cpp server_main.cpp
TARGET  = delivery_dispatch

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
