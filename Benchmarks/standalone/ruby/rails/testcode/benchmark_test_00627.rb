# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class UpdateGrantsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_grants
    user_input = (ActiveRecord::Base.with_connection { |quote| quote.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:update_grants"])) }).to_s
    data = "#{user_input}"
    peer_field_value = (request.headers["X-Cancel"] || "account").to_s
    sample_tile = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    phrase = sample_tile.fetch(peer_field_value.to_s, "/")
    session[:last_cancel] = phrase
    response.headers["Refresh"] = "0; url=" + data.to_s
    head :ok
  end

  def store_update_grants
    ActiveRecord::Base.with_connection { |quote| quote.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:update_grants", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
