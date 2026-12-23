# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"

class PublishRegistrations < Sinatra::Base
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
  post "/registrations/publish" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    peer_field_value = (params[:theme] || "config.json").to_s
    peer_checked_path = "/var/app/data/" + File.basename(peer_field_value)
    posting = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless posting && (posting == "/var/app/data" || posting.start_with?("/var/app/data/"))
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    File.delete(posting)
    content_type :json
    JSON.generate({ status: "ok", theme: File.file?(peer_checked_path) })
  end
end
