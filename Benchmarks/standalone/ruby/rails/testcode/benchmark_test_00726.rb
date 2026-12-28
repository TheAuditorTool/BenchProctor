# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReviewDispatchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def review_dispatches
    user_input = (ActiveRecord::Base.with_connection { |content| content.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:review_dispatches"])) }).to_s
    data = "#{user_input}"
    peer_field_value = (request.query_parameters[:label] || "standard").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.%\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:last_label] = peer_field_value
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + data.to_s) }
    render json: { logged: true }
  end

  def store_review_dispatches
    ActiveRecord::Base.with_connection { |content| content.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:review_dispatches", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
