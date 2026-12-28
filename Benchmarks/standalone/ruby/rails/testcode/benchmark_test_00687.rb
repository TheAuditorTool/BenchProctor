# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TallyRentalsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def tally_rentals
    user_input = (ActiveRecord::Base.with_connection { |content| content.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:tally_rentals"])) }).to_s
    topic_lot = { "value" => user_input }
    data = topic_lot.fetch("value", "")
    page_block = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    $stderr.puts("action=" + page_block.to_s)
    render json: { logged: true }
  end

  def store_tally_rentals
    ActiveRecord::Base.with_connection { |content| content.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:tally_rentals", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
