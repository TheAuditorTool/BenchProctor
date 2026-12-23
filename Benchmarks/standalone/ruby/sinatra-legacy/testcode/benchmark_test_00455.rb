# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class ExtendPromotions < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post "/" do
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    ActiveModel::Type::String.new.cast(user_input)
    draft = []
    user_input.to_s.split(',', -1).each { |sample_entry| draft << sample_entry.strip }
    data = draft.join(',')
    note = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless note && (note == "/var/app/data" || note.start_with?("/var/app/data/"))
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    requested = note.to_s
    unless File.file?(requested) && File.readable?(requested)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    preview = File.open(requested, "rb") { |file| file.read(65_536) }
    content_type :json
    JSON.generate({ preview: preview.to_s })
  end
end
