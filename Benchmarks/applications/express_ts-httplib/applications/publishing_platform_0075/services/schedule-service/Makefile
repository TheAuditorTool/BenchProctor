CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -pthread
SOURCES = export_taxonomy.cpp format_profile.cpp normalize_article.cpp publish_schedule.cpp resolve_article.cpp resolve_roster.cpp rotate_taxonomy.cpp server_main.cpp validate_snapshot.cpp
TARGET  = publish_schedule

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
