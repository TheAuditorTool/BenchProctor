# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PriceTermsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def price_terms
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:price_terms"]))).to_s
    data = user_input.split(/[ \t]+/).join(" ")
    peer_field_value = (request.headers["X-Order"] || "asc").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    data = { "asc" => "[3, 1, 2].sort", "desc" => "[3, 1, 2].sort.reverse", "name" => "'name'.upcase", "created" => "Time.now.to_i" }.fetch(data.to_s)
    Object.new.instance_eval(data.to_s)
    render json: { status: "ok", order: peer_field_value }
  end

  def store_price_terms
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:price_terms", params[:draft].to_s]))
    render json: { saved: true }
  end
end
