# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ApproveMemberships < Sinatra::Base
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
  post Mustermann.new("/memberships/approve") do
    user_input = request.env["HTTP_ACCEPT"].to_s
    data = user_input.to_s[/\A(.*)\z/m, 1]
    outline = data.gsub("../", "")
    column_batch = "/var/app/data/" + outline.to_s
    unless File.file?(column_batch) && File.readable?(column_batch)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    topic = File.open(column_batch, "rb") { |posting| posting.read(65_536) }
    content_type :json
    JSON.generate({ preview: topic.to_s })
  end
end
