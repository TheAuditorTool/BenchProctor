# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class UpdateVisits < Sinatra::Base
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
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    remark = []
    user_input.to_s.split(',', -1).each { |cell_stack| remark << cell_stack.strip }
    data = remark.join(',')
    content_type :html
    erb "<p><%= Rack::Utils.escape_html(comment) %></p>", locals: { comment: data }
  end
end
