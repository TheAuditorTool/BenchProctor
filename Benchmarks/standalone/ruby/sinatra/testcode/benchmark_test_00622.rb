# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class SplitProposals < Sinatra::Base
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
  post "/proposals/split" do
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    title = ->(excerpt_part) { excerpt_part.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = title.call(user_input)
    peer_field_value = (params[:tag] || "general").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.%\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    session[:last_tag] = peer_field_value
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + data.to_s) }
    content_type :json
    JSON.generate({ logged: true })
  end
end
