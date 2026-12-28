# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class AssignRatingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_ratings
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:assign_ratings"]))).to_s
    listing_leaf = ->(clause_panel) { clause_panel.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = listing_leaf.call(user_input)
    peer_field_value = (request.query_parameters[:unit] || "metric").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9_.%]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    unless data =~ /\A[a-zA-Z0-9_.%]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    IO.popen(["sh", "-c", "echo " + data], &:read)
    render json: { status: "ok", unit: peer_field_value }
  end

  def store_assign_ratings
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:assign_ratings", params[:draft].to_s]))
    render json: { saved: true }
  end
end
