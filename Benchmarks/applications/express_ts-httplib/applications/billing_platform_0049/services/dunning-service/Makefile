CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = annotate_batch.cpp app_db.cpp collect_manifest.cpp dunning_notice.cpp fetch_schedule.cpp publish_threshold.cpp server_main.cpp validate_summary.cpp verify_profile.cpp
TARGET  = dunning_notice

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
