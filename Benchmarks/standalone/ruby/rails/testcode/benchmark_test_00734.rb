# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class AssignListingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_listings
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:assign_listings"]))).to_s
    fields = { "value" => user_input }
    data = fields.fetch("value", "")
    output = IO.popen(["ruby", "-e", data.to_s], &:read)
    render json: { output: output }
  end

  def store_assign_listings
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:assign_listings", params[:draft].to_s]))
    render json: { saved: true }
  end
end
