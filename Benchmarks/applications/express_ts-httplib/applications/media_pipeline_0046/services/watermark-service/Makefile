CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp merge_report.cpp merge_summary.cpp normalize_snapshot.cpp prune_record.cpp publish_report.cpp reconcile_record.cpp server_main.cpp watermark_apply.cpp
TARGET  = watermark_apply

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
