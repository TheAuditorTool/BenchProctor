# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "socket"

class CreateCampaignsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def create_campaigns
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:create_campaigns"]))).to_s
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    notice_line = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    draft_part = notice_line.fetch(data.to_s, "https://api.intra.net/health")
    TCPSocket.new(URI.parse(draft_part.to_s).host, 80).close
    render json: { status: "ok" }
  end

  def store_create_campaigns
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:create_campaigns", params[:draft].to_s]))
    render json: { saved: true }
  end
end
