# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class SplitCampaigns < Sinatra::Base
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
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    piece = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case piece
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    profile = (JSON.parse(data.to_s) rescue {})["profile"]
    if !profile.nil?
      email = profile.dig("contact", "email")
      content_type :json
      JSON.generate({ email: email })
    else
      halt 404, JSON.generate({ error: "not found" })
    end
  end
end
