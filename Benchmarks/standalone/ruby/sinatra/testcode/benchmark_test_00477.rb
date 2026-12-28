# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ShowLessons < Sinatra::Base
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
  post "/lessons/show" do
    user_input = params[:upload][:filename].to_s rescue ""
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    topic = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case topic
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    hasher = Digest::SHA256.new
    hasher.update(data.to_s)
    digest = hasher.hexdigest
    content_type :json
    JSON.generate({ digest: digest })
  end
end
