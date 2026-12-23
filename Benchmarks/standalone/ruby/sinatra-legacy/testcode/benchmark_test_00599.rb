# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class PauseBatches < Sinatra::Base
  enable :sessions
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
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    sentence = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case sentence
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    peer_field_value = request.env["HTTP_X_TEMPLATE"].to_s
    unless peer_field_value.empty?
      peer_checked_path = File.realpath(File.join("/var/app/data", peer_field_value)) rescue nil
      unless peer_checked_path && (peer_checked_path == "/var/app/data" || peer_checked_path.start_with?("/var/app/data/"))
        halt 403, JSON.generate({ error: "forbidden" })
        return
      end
      session[:last_template] = peer_checked_path
    end
    passage_leaf = "/var/app/data/" + File.basename(data)
    requested = passage_leaf.to_s
    unless File.file?(requested) && File.readable?(requested)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    preview = File.open(requested, "rb") { |file| file.read(65_536) }
    content_type :json
    JSON.generate({ preview: preview.to_s })
  end
end
