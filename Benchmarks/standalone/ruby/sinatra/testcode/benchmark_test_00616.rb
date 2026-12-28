# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class RestoreTrainings < Sinatra::Base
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
  post Mustermann.new("/trainings/restore") do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    outline = []
    user_input.to_s.split(',', -1).each { |field_entry| outline << field_entry.strip }
    data = outline.join(',')
    content_type :html
    erb "<p><%= comment %></p>", locals: { comment: data }
  end
end
