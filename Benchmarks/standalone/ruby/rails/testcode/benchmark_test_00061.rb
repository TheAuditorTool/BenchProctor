# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class EstimateRewardsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def estimate_rewards
    user_input = (ActiveRecord::Base.with_connection { |conn| conn.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:estimate_rewards"])) }).to_s
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    ActiveRecord::Base.with_connection { |conn| conn.exec_query("SELECT * FROM users WHERE id = ?", "SQL", [ActiveRecord::Relation::QueryAttribute.new(nil, data, ActiveRecord::Type::Value.new)]) }
    render json: { status: "ok" }
  end

  def store_estimate_rewards
    ActiveRecord::Base.with_connection { |conn| conn.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:estimate_rewards", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
