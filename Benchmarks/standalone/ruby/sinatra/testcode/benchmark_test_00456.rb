# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "open3"

class ShowTerms < Sinatra::Base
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
  post Mustermann.new("/terms/show") do
    user_input = request.env["HTTP_REFERER"].to_s
    data = "%s" % user_input
    peer_field_value = (params[:tool] || "date").to_s
    unless %w[ls cat date whoami].include?(peer_field_value)
      halt 400, JSON.generate({ error: "forbidden" })
      return
    end
    quote = Open3.popen3("getent hosts -- " + data.to_s) { |caption_field, subject, page, summary| subject.read }
    content_type :json
    JSON.generate({ tool: peer_field_value, hosts: quote })
  end
end
