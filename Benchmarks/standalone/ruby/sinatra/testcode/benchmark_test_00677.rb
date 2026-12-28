# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ArchiveProjects < Sinatra::Base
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
  post "/projects/archive" do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.to_s[0, 1_048_576]
    caption_field = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless caption_field && (caption_field == "/var/app/data" || caption_field.start_with?("/var/app/data/"))
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    content = File.read(caption_field)
    content_type :json
    JSON.generate({ content: content })
  end
end
