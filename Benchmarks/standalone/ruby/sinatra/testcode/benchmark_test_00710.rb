# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class CancelJobs < Sinatra::Base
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
  post "/jobs/cancel" do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |entry| entry.provided? && entry.basic? ? entry.username : "" }.to_s
    column_unit = []
    user_input.to_s.split(',', -1).each { |segment| column_unit << segment.strip }
    data = column_unit.join(',')
    response.set_cookie(:session, { value: data, httponly: true, same_site: :strict })
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
