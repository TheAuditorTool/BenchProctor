CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp archive_batch.cpp archive_policy.cpp build_schedule.cpp format_record.cpp load_schedule.cpp reconcile_config.cpp return_request.cpp server_main.cpp summarize_index.cpp
TARGET  = return_request

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
