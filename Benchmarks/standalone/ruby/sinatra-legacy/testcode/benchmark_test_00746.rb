# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class SummarizeRegistrations < Sinatra::Base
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
  post Mustermann.new("/registrations/summarize") do
    user_input = params[:multipart_field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    topic_group = lambda do |caption|
      caption.to_s.strip
    end
    data = topic_group.call(user_input)
    outline = data.to_s
    unless outline.start_with?("/") && !outline.start_with?("//") && !outline.include?("\\") && !outline.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    headers["Refresh"] = "0; url=" + outline.to_s
    halt 200
  end
end
