CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lhiredis -lsqlite3 -pthread
SOURCES = app_db.cpp audit_policy.cpp audit_profile.cpp enrich_checkpoint.cpp export_summary.cpp httplib_impl.cpp message_publish.cpp prune_schedule.cpp render_profile.cpp server_main.cpp validate_schedule.cpp
TARGET  = message_publish

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
