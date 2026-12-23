# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class MergeTrainings < Sinatra::Base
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
  post Mustermann.new("/trainings/merge") do
    user_input = request.body.read
    tokens = user_input.split(',')
    data = tokens.join(' ')
    processed = data.to_s.gsub("<script", "&lt;script")
    content_type :html
    stream do |out|
      out << "<div>" + processed + "</div>"
    end
  end
end
