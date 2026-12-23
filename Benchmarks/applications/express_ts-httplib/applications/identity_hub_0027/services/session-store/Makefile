CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lxml2 -pthread
SOURCES = archive_summary.cpp collect_policy.cpp load_record.cpp merge_profile.cpp prune_receipt.cpp rotate_record.cpp server_main.cpp session_create.cpp validate_receipt.cpp
TARGET  = session_create

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
