# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "net/http"

class RankQuotesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rank_quotes
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:rank_quotes"]))).to_s
    data = user_input.split(/[ \t]+/).join(" ")
    delivery = Net::HTTP.post(URI(data.to_s), { event: "export.ready" }.to_json, "Content-Type" => "application/json")
    render json: { delivered: delivery.code.to_i }
  end

  def store_rank_quotes
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:rank_quotes", params[:draft].to_s]))
    render json: { saved: true }
  end
end
