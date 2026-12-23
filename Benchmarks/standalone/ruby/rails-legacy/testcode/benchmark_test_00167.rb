# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"

class PublishGrantsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def publish_grants
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:publish_grants"]))).to_s
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    peer_field_value = (request.headers["X-Back"] || "orders").to_s
    part = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    notice_group = part.fetch(peer_field_value.to_s, "/")
    session[:last_back] = notice_group
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(data.to_s) + "\">"
    render html: (page).html_safe
  end

  def store_publish_grants
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:publish_grants", params[:draft].to_s]))
    render json: { saved: true }
  end
end
